import express from 'express';
import fs from 'fs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import cloudinary from '../config/cloudinary.js';
import { upload } from '../middleware/multer.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// POST /api/users/upload - Upload obrázku přes Multer do Cloudinary
router.post('/upload', (req, res) => {
  upload.single('image')(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ message: err.message });
    }

    try {
      if (!req.file) {
        return res.status(400).json({ message: 'Nebyl vybrán žádný soubor.' });
      }

      // Převod bufferu z paměti na base64 data URI pro Cloudinary
      const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;

      const result = await cloudinary.uploader.upload(base64Image, {
        folder: 'mern_users',
      });

      return res.status(200).json({ url: result.secure_url });
    } catch (error) {
      console.error('Cloudinary chyba:', error);
      return res.status(500).json({ message: 'Chyba při nahrávání na Cloudinary.', error: error.message });
    }
  });
});



// POST /api/users/register
router.post('/register', async (req, res) => {
  try {
    const { name, surname, email, age, image, password } = req.body;

    if (!name || !surname || !email || !age || !image || !password) {
      return res.status(400).json({ message: 'Vyplň prosím všechna povinná pole.' });
    }

/*     if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Hesla se neshodují.' });
    } */

    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return res.status(409).json({ message: 'Uživatel s tímto e-mailem již existuje.' });
    }

    const user = await User.create({
      name,
      surname,
      email,
      age: Number(age),
      image,
      password,
    });

    const token = generateToken(user._id);

    res.cookie('token', token, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({ token, user });
  } catch (error) {
    console.error('Chyba registrace:', error);
    return res.status(500).json({ message: error.message });
  }
});

// POST /api/users/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Zadej e-mail i heslo.' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Neplatný e-mail nebo heslo.' });
    }

    const token = generateToken(user._id);

    res.cookie('token', token, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({ token, user });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// POST /api/users/logout
router.post('/logout', (_req, res) => {
  res.clearCookie('token');
  return res.status(200).json({ message: 'Odhlášení proběhlo úspěšně.' });
});

// GET /api/users/me - Aktuální přihlášený uživatel
router.get('/me', protect, async (req, res) => {
  return res.status(200).json({ user: req.user });
});

// GET /api/users - Všichni registrovaní uživatelé
router.get('/', protect, async (_req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    return res.status(200).json({ users });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

export default router;
