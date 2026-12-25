import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './db/connectDB.js';
import userRoutes from './routes/userRoutes.js';

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: [
      process.env.FRONTEND_URL,
      'https://client-z1qm.onrender.com' // bez lomítka na konci!
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get('/', (_req, res) => {
  res.json({ status: 'API běží' });
});

app.use('/api/users', userRoutes);

app.use((err, _req, res, _next) => {
  console.error('Chyba serveru:', err);
  res.status(500).json({ message: err.message || 'Chyba serveru' });
});

app.listen(PORT, () => {
  console.log(`Server běží na http://localhost:${PORT}`);
});
