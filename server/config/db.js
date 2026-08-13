const mongoose = require('mongoose');

let isConnected = false;
let mongoMemoryServer = null;

/**
 * Connects to MongoDB using the following priority order:
 *  1. MongoDB Atlas  — MONGODB_URI must be a real Atlas SRV URI (mongodb+srv://)
 *  2. Local MongoDB  — mongodb://127.0.0.1:27017/devspace_db (fast-fail 1.5s)
 *  3. In-Memory DB   — zero-config fallback via mongodb-memory-server (dev only)
 *
 * To use Atlas, set in server/.env:
 *   MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/devspace-ai?retryWrites=true&w=majority
 */
const connectDB = async () => {
  if (isConnected) {
    console.log('[MongoDB]: Already connected, reusing existing connection.');
    return;
  }

  const mongoURI = process.env.MONGODB_URI;

  // ── 1. MongoDB Atlas (only if it's a real SRV URI, not localhost) ──────────
  const isAtlasURI = mongoURI && mongoURI.startsWith('mongodb+srv://') && !mongoURI.includes('<');

  if (isAtlasURI) {
    try {
      console.log('[MongoDB]: Connecting to MongoDB Atlas...');
      const conn = await mongoose.connect(mongoURI, {
        serverSelectionTimeoutMS: 10000,
      });
      isConnected = true;
      console.log('✅ MongoDB connected successfully');
      console.log(`   Host: ${conn.connection.host}`);
      console.log(`   DB:   ${conn.connection.name}`);
      return;
    } catch (error) {
      console.error('❌ MongoDB Atlas connection failed:', error.message);
      console.error('   Verify your Atlas URI, username, password, and Network Access settings.');
    }
  } else if (mongoURI && mongoURI.includes('<')) {
    console.warn('[MongoDB]: MONGODB_URI still has placeholder text — skipping Atlas.');
  } else if (!mongoURI || !mongoURI.startsWith('mongodb+srv://')) {
    console.log('[MongoDB]: No Atlas URI configured — trying local MongoDB first...');
  }

  // ── 2. Local MongoDB ───────────────────────────────────────────────────────
  try {
    const conn = await mongoose.connect('mongodb://127.0.0.1:27017/devspace_db', {
      serverSelectionTimeoutMS: 1500,
    });
    isConnected = true;
    console.log('✅ MongoDB connected successfully (local)');
    console.log(`   Host: ${conn.connection.host}`);
    return;
  } catch (err) {
    console.log('[MongoDB]: Local MongoDB not installed/running — using in-memory fallback.');
  }

  // ── 3. In-Memory MongoDB (dev fallback — data resets on restart) ───────────
  try {
    console.log('[MongoDB]: Starting in-memory MongoDB...');
    const { MongoMemoryServer } = require('mongodb-memory-server');
    mongoMemoryServer = await MongoMemoryServer.create();
    const uri = mongoMemoryServer.getUri();
    await mongoose.connect(uri);
    isConnected = true;
    console.log('✅ MongoDB connected successfully (in-memory)');
    console.log('   ⚠️  Data will reset every time the server restarts.');
    console.log('   ➡️  Add your Atlas URI to server/.env to persist data:');
    console.log('       MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/devspace-ai');
  } catch (memErr) {
    console.error('❌ All MongoDB connection methods failed:', memErr.message);
    console.error('   Please set MONGODB_URI=<your-atlas-uri> in server/.env');
  }
};

module.exports = connectDB;
