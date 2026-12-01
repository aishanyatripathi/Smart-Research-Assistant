import mongoose from 'mongoose';

const notebookSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    description: { type: String, default: '' },
    category: { type: String, default: 'General' },
    updatedAt: { type: String, required: true },
    sourcesCount: { type: Number, default: 0 },
  },
  { versionKey: false }
);

const sourceSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    notebookId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    type: { type: String, enum: ['pdf', 'text', 'note'], default: 'text' },
    active: { type: Boolean, default: true },
    chunkCount: { type: Number, default: 0 },
    createdAt: { type: String, required: true },
    content: { type: String, required: true },
  },
  { versionKey: false }
);

const citationSchema = new mongoose.Schema(
  {
    docTitle: String,
    pageNumber: Number,
    excerpt: String,
  },
  { _id: false }
);

const chatMessageSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    notebookId: { type: String, required: true, index: true },
    sender: { type: String, enum: ['user', 'ai'], required: true },
    text: { type: String, required: true },
    citations: { type: [citationSchema], default: [] },
    socraticMode: { type: Boolean, default: false },
    timestamp: { type: String, required: true },
  },
  { versionKey: false }
);

const quizQuestionSchema = new mongoose.Schema(
  {
    id: String,
    question: String,
    options: [String],
    correctAnswer: Number,
    explanation: String,
    difficulty: String,
  },
  { _id: false }
);

const quizSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    notebookId: { type: String, required: true, index: true },
    createdAt: { type: String, required: true },
    questions: { type: [quizQuestionSchema], default: [] },
  },
  { versionKey: false }
);

const flashcardSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    notebookId: { type: String, required: true, index: true },
    docTitle: { type: String, default: '' },
    front: { type: String, required: true },
    back: { type: String, required: true },
    category: { type: String, default: 'Core Concepts' },
    interval: { type: Number, default: 1 },
    repetition: { type: Number, default: 0 },
    easeFactor: { type: Number, default: 2.5 },
    dueDate: { type: String, required: true },
  },
  { versionKey: false }
);

const studyRoomSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    code: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    host: { type: String, required: true },
    participants: { type: [String], default: [] },
    activeNotebookId: { type: String, required: true },
  },
  { versionKey: false }
);

export const NotebookModel = mongoose.models.Notebook || mongoose.model('Notebook', notebookSchema);
export const SourceModel = mongoose.models.Source || mongoose.model('Source', sourceSchema);
export const ChatMessageModel = mongoose.models.ChatMessage || mongoose.model('ChatMessage', chatMessageSchema);
export const QuizModel = mongoose.models.Quiz || mongoose.model('Quiz', quizSchema);
export const FlashcardModel = mongoose.models.Flashcard || mongoose.model('Flashcard', flashcardSchema);
export const StudyRoomModel = mongoose.models.StudyRoom || mongoose.model('StudyRoom', studyRoomSchema);
