import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './db/connectDB.js';
import userRoutes from './routes/userRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Načtení .env přímo ze složky server/
dotenv.config({ path: path.join(__dirname, '.env') });

connectDB();

const app = express();
app.set('trust proxy', 1);

// Načte URL z Renderu nebo použije localhost pro vývoj
const rawFrontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

// Zajistí, že adresa začíná na https:// a NEMÁ lomítko na konci
const allowedOrigin = rawFrontendUrl.startsWith('http')
  ? rawFrontendUrl.replace(/\/$/, '')
  : `https://${rawFrontendUrl.replace(/\/$/, '')}`;


app.use(cors({
  origin: allowedOrigin,
  credentials: true // Nutné, pokud používáte cookies nebo autorizační hlavičky pro /me
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/api/users', userRoutes);

app.use((err, req, res, next) => {
  if (err.message && err.message.startsWith('CORS policy')) {
    return res.status(403).json({ message: err.message });
  }
  console.error(err.stack);
  res.status(500).json({ message: err.message || 'Interní chyba serveru' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server běží na portu ${PORT}`));
