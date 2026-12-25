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
const PORT = process.env.PORT || 5000;
const clientDist = path.join(path.dirname(fileURLToPath(import.meta.url)), '../client/dist');

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/api/users', userRoutes);

// Sestavený React klient; ostatní cesty mimo /api řeší React Router
app.use(express.static(clientDist));
app.get(/^(?!\/api(\/|$)).*/, (_req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'));
});

app.use((err, _req, res, _next) => {
  console.error('Chyba serveru:', err);
  res.status(500).json({ message: err.message || 'Chyba serveru' });
});

app.listen(PORT, () => {
  console.log(`Server běží na http://localhost:${PORT}`);
});
