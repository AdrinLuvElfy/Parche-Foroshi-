import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import mongoose from 'mongoose';
import productRoutes from './routes/products';
import categoryRoutes from './routes/categories';

dotenv.config();

const app = express();

// CORS configuration
app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? true : ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

console.log('Environment variables:');
console.log('NODE_ENV:', process.env.NODE_ENV);
console.log('MONGODB_URI:', process.env.MONGODB_URI ? 'SET' : 'NOT SET');

// Connect to MongoDB if MONGODB_URI is provided
const mongoUri = process.env.MONGODB_URI || process.env.DATABASE_URL;
if (mongoUri) {
  mongoose.set('strictQuery', false);
  mongoose.connect(mongoUri)
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error('MongoDB connection error:', err));
} else {
  console.log('MONGODB_URI not set - using SQLite fallback');
}

function getDatabaseType(): 'mongodb' | 'sqlite' | 'unknown' {
  if (mongoose.connection.readyState === 1) return 'mongodb';
  // اگر مونگو وصل نیست و fallbackی دارید می‌توانید sqlite برگردانید
  return process.env.MONGODB_URI ? 'unknown' : 'sqlite';
}

// API Routes
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'healthy',
    database: getDatabaseType(),
    timestamp: new Date().toISOString()
  });
});

// Test endpoint for debugging
app.get('/api/test', (_req, res) => {
  res.json({ 
    message: 'API is working',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV
  });
});

// Test auth endpoint
app.post('/api/test-auth', (req, res) => {
  res.json({ 
    message: 'Auth endpoint is working',
    body: req.body,
    timestamp: new Date().toISOString()
  });
});

// Environment variables debug endpoint
app.get('/api/debug', (_req, res) => {
  res.json({
    NODE_ENV: process.env.NODE_ENV,
    MONGODB_URI: process.env.MONGODB_URI ? 'SET' : 'NOT SET',
    PORT: process.env.PORT,
    JWT_SECRET: process.env.JWT_SECRET ? 'SET' : 'NOT SET',
    DATABASE_TYPE: getDatabaseType()
  });
});

// Error handling middleware
app.use((err: any, req: any, res: any, next: any) => {
  console.error('Error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// Serve uploaded files
// Serve uploaded files (use env or fallback). In production default to /tmp/uploads
const uploadRoot = process.env.UPLOAD_DIR || (process.env.NODE_ENV === 'production'
  ? '/tmp/uploads'
  : path.resolve(process.cwd(), 'uploads'));
app.use('/uploads', express.static(uploadRoot));

// Serve Vite build (production)
const distDir = path.resolve(process.cwd(), 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  // SPA fallback to index.html - catch all routes except API
  app.use((req, res) => {
    // Skip API routes
    if (req.path.startsWith('/api/')) {
      return res.status(404).json({ error: 'API route not found' });
    }
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

const port = process.env.PORT || 3000;
app.listen(port, '0.0.0.0', () => {
  console.log(`Server running on port ${port}`);
});