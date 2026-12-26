import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './db/connectDB.js';
import userRoutes from './routes/userRoutes.js';

dotenv.config();

const app = express();

app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://vercel.app' // <-- Nahraďte přesnou URL vašeho frontendu (BEZ lomítka na konci!)
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true // Použijte pouze pokud posíláte cookies nebo Authorization hlavičku
}));
app.options('*', cors());

app.use(express.json({ limit: '4.5mb' }));
app.use(express.urlencoded({ extended: true, limit: '4.5mb' }));
app.use(cookieParser());

// Ensure MongoDB is connected before handling any API request
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error('[DB Middleware Error]:', error.message);
    res.status(500).json({ message: `Database connection failed: ${error.message}` });
  }
});

app.use('/api/users', userRoutes);

app.get('/api', (req, res) => {
  res.status(200).json({ status: 'OK', env: process.env.NODE_ENV });
});

const PORT = process.env.PORT || 5000;
if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

export default app;
