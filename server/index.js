import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import pdfParse from 'pdf-parse';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectMongoDB, isMongoConnected } from './config/db.js';
import { RAGEngine } from './services/ragEngine.js';
import { db } from './services/dbStore.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Multer memory storage for PDF & file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB max
});

const ragEngine = new RAGEngine(process.env.GEMINI_API_KEY);

// API Health check
app.get('/api/health', (req, res) => {
  const mongoConnected = isMongoConnected();
  res.json({
    status: 'ok',
    service: 'Smart Research & Study Assistant API',
    hasGeminiKey: ragEngine.hasApiKey(),
    mongoConnected,
    storageMode: mongoConnected ? 'mongodb' : 'json-fallback',
  });
});

// --- NOTEBOOKS API ---
app.get('/api/notebooks', async (req, res) => {
  try {
    const notebooks = await db.getNotebooks();
    res.json(notebooks);
  } catch (err) {
    console.error('Error fetching notebooks:', err);
    res.status(500).json({ error: 'Failed to load notebooks' });
  }
});

app.post('/api/notebooks', async (req, res) => {
  try {
    const { title, description, category } = req.body;
    if (!title) return res.status(400).json({ error: 'Title is required' });
    const newNb = await db.createNotebook({ title, description, category });
    res.status(201).json(newNb);
  } catch (err) {
    console.error('Error creating notebook:', err);
    res.status(500).json({ error: 'Failed to create notebook' });
  }
});

// --- SOURCES API (Document Ingestion & Chunking) ---
app.get('/api/notebooks/:notebookId/sources', async (req, res) => {
  try {
    const sources = await db.getSources(req.params.notebookId);
    res.json(sources);
  } catch (err) {
    console.error('Error fetching sources:', err);
    res.status(500).json({ error: 'Failed to load sources' });
  }
});

app.post('/api/notebooks/:notebookId/sources/upload', upload.single('file'), async (req, res) => {
  try {
    const { notebookId } = req.params;
    let textContent = '';
    let title = req.body.title || 'Untitled Document';
    let type = 'text';

    if (req.file) {
      title = req.file.originalname;
      if (req.file.mimetype === 'application/pdf' || title.endsWith('.pdf')) {
        type = 'pdf';
        try {
          const parsed = await pdfParse(req.file.buffer);
          textContent = parsed.text;
        } catch (pdfErr) {
          console.warn('PDF parsing warning:', pdfErr.message);
          textContent = req.file.buffer.toString('utf-8');
        }
      } else {
        textContent = req.file.buffer.toString('utf-8');
      }
    } else if (req.body.content) {
      textContent = req.body.content;
      type = 'text';
    } else {
      return res.status(400).json({ error: 'No file or content uploaded' });
    }

    if (!textContent || textContent.trim().length === 0) {
      return res.status(400).json({ error: 'Document text content is empty' });
    }

    // Process RAG chunking
    const chunks = ragEngine.chunkText(textContent, 500, 100);

    const newSource = await db.addSource({
      notebookId,
      title,
      type,
      content: textContent,
      chunkCount: chunks.length,
    });

    res.status(201).json(newSource);
  } catch (err) {
    console.error('Error uploading source:', err);
    res.status(500).json({ error: 'Failed to process document upload' });
  }
});

app.patch('/api/sources/:sourceId/toggle', async (req, res) => {
  try {
    const updated = await db.toggleSource(req.params.sourceId);
    if (!updated) return res.status(404).json({ error: 'Source not found' });
    res.json(updated);
  } catch (err) {
    console.error('Error toggling source:', err);
    res.status(500).json({ error: 'Failed to toggle source' });
  }
});

app.delete('/api/sources/:sourceId', async (req, res) => {
  try {
    const success = await db.deleteSource(req.params.sourceId);
    if (!success) return res.status(404).json({ error: 'Source not found' });
    res.json({ message: 'Source deleted successfully' });
  } catch (err) {
    console.error('Error deleting source:', err);
    res.status(500).json({ error: 'Failed to delete source' });
  }
});

// --- RAG CONVERSATIONAL CHAT ENGINE ---
app.get('/api/notebooks/:notebookId/chats', async (req, res) => {
  try {
    const chats = await db.getChats(req.params.notebookId);
    res.json(chats);
  } catch (err) {
    console.error('Error fetching chats:', err);
    res.status(500).json({ error: 'Failed to load chats' });
  }
});

app.post('/api/notebooks/:notebookId/chat', async (req, res) => {
  try {
    const { notebookId } = req.params;
    const { question, socraticMode = false } = req.body;

    if (!question) return res.status(400).json({ error: 'Question parameter is required' });

    const previousChats = await db.getChats(notebookId);

    // Save user message
    await db.addChat({ notebookId, sender: 'user', text: question });

    // Get active sources for this notebook
    const allSources = await db.getSources(notebookId);
    const sources = allSources.filter((s) => s.active);

    if (sources.length === 0) {
      const responseMsg = await db.addChat({
        notebookId,
        sender: 'ai',
        text: '⚠️ No active sources found in this notebook. Please upload or enable at least one document source to get grounded responses.',
        citations: [],
      });
      return res.json(responseMsg);
    }

    // Flatten all chunks from active sources
    const allChunks = [];
    sources.forEach((src) => {
      const chunks = ragEngine.chunkText(src.content, 500, 100);
      chunks.forEach((chunkContent, idx) => {
        allChunks.push({
          docTitle: src.title,
          pageNumber: Math.floor(idx / 3) + 1,
          content: chunkContent,
        });
      });
    });

    // RAG Semantic Vector Search
    const topChunks = ragEngine.retrieveContext(question, allChunks, 4);

    // RAG Answer Generation with Citations
    const ragResult = await ragEngine.generateAnswer({
      query: question,
      contextChunks: topChunks,
      socraticMode,
      conversationHistory: previousChats,
    });

    const aiMessage = await db.addChat({
      notebookId,
      sender: 'ai',
      text: ragResult.answer,
      citations: ragResult.citations,
      socraticMode,
    });

    res.json(aiMessage);
  } catch (err) {
    console.error('Chat error:', err);
    res.status(500).json({ error: 'Failed to process chat query' });
  }
});

// --- ACTIVE RECALL: QUIZ GENERATOR API ---
app.get('/api/notebooks/:notebookId/quizzes', async (req, res) => {
  try {
    const quizzes = await db.getQuizzes(req.params.notebookId);
    res.json(quizzes);
  } catch (err) {
    console.error('Error fetching quizzes:', err);
    res.status(500).json({ error: 'Failed to load quizzes' });
  }
});

app.post('/api/notebooks/:notebookId/quizzes/generate', async (req, res) => {
  try {
    const { notebookId } = req.params;
    const allSources = await db.getSources(notebookId);
    const sources = allSources.filter((s) => s.active);

    if (sources.length === 0) {
      return res.status(400).json({ error: 'Please enable at least one document source to generate a quiz.' });
    }

    const allChunks = [];
    sources.forEach((src) => {
      const chunks = ragEngine.chunkText(src.content, 500, 100);
      chunks.forEach((c) => allChunks.push({ docTitle: src.title, content: c }));
    });

    const quizQuestions = await ragEngine.generateQuiz(allChunks, 4);
    const saved = await db.saveQuiz(notebookId, quizQuestions);
    res.status(201).json(saved);
  } catch (err) {
    console.error('Quiz error:', err);
    res.status(500).json({ error: 'Failed to generate quiz' });
  }
});

// --- ACTIVE RECALL: FLASHCARDS (SM-2) API ---
app.get('/api/notebooks/:notebookId/flashcards', async (req, res) => {
  try {
    const cards = await db.getFlashcards(req.params.notebookId);
    res.json(cards);
  } catch (err) {
    console.error('Error fetching flashcards:', err);
    res.status(500).json({ error: 'Failed to load flashcards' });
  }
});

app.post('/api/notebooks/:notebookId/flashcards/generate', async (req, res) => {
  try {
    const { notebookId } = req.params;
    const allSources = await db.getSources(notebookId);
    const sources = allSources.filter((s) => s.active);

    if (sources.length === 0) {
      return res.status(400).json({ error: 'Please enable at least one document source to generate flashcards.' });
    }

    const allChunks = [];
    sources.forEach((src) => {
      const chunks = ragEngine.chunkText(src.content, 500, 100);
      chunks.forEach((c) => allChunks.push({ docTitle: src.title, content: c }));
    });

    const generatedCards = await ragEngine.generateFlashcards(allChunks, 5);
    const saved = await db.saveFlashcards(notebookId, generatedCards);
    res.status(201).json(saved);
  } catch (err) {
    console.error('Flashcard error:', err);
    res.status(500).json({ error: 'Failed to generate flashcards' });
  }
});

app.post('/api/flashcards/:cardId/review', async (req, res) => {
  try {
    const { rating } = req.body; // 0 (Again), 1 (Hard), 2 (Good), 3 (Easy)
    if (rating === undefined) return res.status(400).json({ error: 'Rating is required' });

    const updated = await db.updateFlashcardSM2(req.params.cardId, Number(rating));
    if (!updated) return res.status(404).json({ error: 'Flashcard not found' });
    res.json(updated);
  } catch (err) {
    console.error('Flashcard review error:', err);
    res.status(500).json({ error: 'Failed to update flashcard review' });
  }
});

// --- AUDIO OVERVIEW (PODCAST DEEP DIVE) API ---
app.get('/api/notebooks/:notebookId/audio-overview', async (req, res) => {
  try {
    const { notebookId } = req.params;
    const allSources = await db.getSources(notebookId);
    const sources = allSources.filter((s) => s.active);

    if (sources.length === 0) {
      return res.status(400).json({ error: 'Please upload document sources to generate an audio overview.' });
    }

    const allChunks = [];
    sources.forEach((src) => {
      const chunks = ragEngine.chunkText(src.content, 500, 100);
      chunks.forEach((c) => allChunks.push({ docTitle: src.title, content: c }));
    });

    const overview = await ragEngine.generateAudioOverview(allChunks);
    res.json(overview);
  } catch (err) {
    console.error('Audio overview error:', err);
    res.status(500).json({ error: 'Failed to generate audio overview' });
  }
});

// --- STUDY ROOMS COLLABORATION API ---
app.get('/api/study-rooms', async (req, res) => {
  try {
    const rooms = await db.getStudyRooms();
    res.json(rooms);
  } catch (err) {
    console.error('Study rooms error:', err);
    res.status(500).json({ error: 'Failed to load study rooms' });
  }
});

app.post('/api/study-rooms/join', async (req, res) => {
  try {
    const { code, userName } = req.body;
    if (!code || !userName) return res.status(400).json({ error: 'Room code and user name required' });
    const room = await db.joinStudyRoom(code, userName);
    if (!room) return res.status(404).json({ error: 'Room code not found' });
    res.json(room);
  } catch (err) {
    console.error('Study room join error:', err);
    res.status(500).json({ error: 'Failed to join study room' });
  }
});

async function startServer() {
  const connected = await connectMongoDB(process.env.MONGODB_URI);
  if (connected) {
    await db.seedMongoIfEmpty();
  }

  app.listen(PORT, () => {
    console.log(`🚀 Smart Research & Study Assistant Backend running on http://localhost:${PORT}`);
    console.log(`   Storage: ${connected ? 'MongoDB' : 'Local JSON fallback'} | Gemini API Key: ${ragEngine.hasApiKey() ? 'Configured' : 'Not set (using fallback)'}`);
  });
}

startServer();
