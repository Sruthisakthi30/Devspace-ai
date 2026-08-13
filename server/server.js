require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Logging Middleware
app.use((req, res, next) => {
  console.log(`[API Request]: ${req.method} ${req.url}`);
  next();
});

// Mount Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));
app.use('/api/issues', require('./routes/issueRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));
app.use('/api/workspace', require('./routes/workspaceRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));
app.use('/api/showcase', require('./routes/showcaseRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    app: 'DevSpace AI REST API Server',
    academicContext: '22MDC55 - Full Stack Lab (Coimbatore Institute of Technology)',
    timestamp: new Date(),
  });
});

// Global Error Handler Middleware
app.use((err, req, res, next) => {
  console.error('[Unhandled Error]:', err.stack || err.message);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

// 404 Route Handler
app.use('*', (req, res) => {
  res.status(404).json({ success: false, message: 'API Endpoint not found' });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`[DevSpace AI Server running]: http://localhost:${PORT}`);
  console.log(`[Environment]: ${process.env.NODE_ENV || 'development'}`);
  console.log(`=======================================================`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use by another process.`);
    console.error(`Attempting fallback to port ${Number(PORT) + 1}...`);
    const fallbackPort = Number(PORT) + 1;
    const fallbackServer = app.listen(fallbackPort, () => {
      console.log(`[DevSpace AI Server running on fallback]: http://localhost:${fallbackPort}`);
    });
    fallbackServer.on('error', (e) => console.error('Fallback server error:', e.message));
  } else {
    console.error('Server error:', err.message);
  }
});
