import mongoose from 'mongoose';

const PLACEHOLDER_MARKERS = ['<username>', '<password>', '<cluster>', 'your_mongodb'];

export function isValidMongoUri(uri) {
  if (!uri || typeof uri !== 'string') return false;
  const trimmed = uri.trim();
  if (!trimmed) return false;
  return !PLACEHOLDER_MARKERS.some((marker) => trimmed.includes(marker));
}

export function isMongoConnected() {
  return mongoose.connection.readyState === 1;
}

export async function connectMongoDB(uri = process.env.MONGODB_URI) {
  if (!isValidMongoUri(uri)) {
    console.log('ℹ️  MONGODB_URI not configured in server/.env — using local JSON store fallback.');
    return false;
  }

  try {
    await mongoose.connect(uri.trim(), {
      serverSelectionTimeoutMS: 6000,
    });
    console.log('✅ Connected to MongoDB cluster');
    return true;
  } catch (err) {
    console.warn(`⚠️  MongoDB connection failed (${err.message}) — falling back to local JSON store.`);
    return false;
  }
}
