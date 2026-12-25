import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './db/connectDB.js';
import userRoutes from './routes/userRoutes.js';

dotenv.config();
connectDB();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Mandatory on Vercel so Express trusts reverse proxy HTTPS headers for Secure cookies
app.set('trust proxy', 1);

// DETAILED CORS CONFIGURATION FOR VERCEL (REGISTER, LOGIN, CLOUDINARY UPLOAD)
const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  process.env.CLIENT_URL,
  process.env.VERCEL_CLIENT_URL,
].filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {
    // Allow server-to-server requests or tools without an Origin header
    if (!origin) return callback(null, true);

    // Allow production and preview deployment URLs on Vercel (*.vercel.app)
    const isVercelDeployment = /^https:\/\/[a-zA-Z0-9-]+\.vercel\.app$/.test(origin);

    if (allowedOrigins.includes(origin) || isVercelDeployment) {
      callback(null, true);
    } else {
      callback(new Error(`CORS policy blocked request from unverified origin: ${origin}`));
    }
  },
  credentials: true, // Essential for transmitting HttpOnly JWT cookies on Vercel
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: [
    'Content-Type', // Supports application/json and multipart/form-data (Cloudinary upload)
    'Authorization',
    'X-Requested-With',
    'Accept',
    'Origin',
    'Cache-Control',
  ],
  exposedHeaders: ['Set-Cookie'],
  maxAge: 86400, // Cache preflight OPTIONS response for 24 hours
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
// Explicitly handle preflight OPTIONS requests across all routes
app.options('*', cors(corsOptions));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Static access to local uploads folder during development
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 5000;
if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => {
    console.log(`[SERVER] Atelier API running at http://localhost:${PORT}`);
  });
}

export default app;
