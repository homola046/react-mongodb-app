import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import upload from '../middleware/multer.js';
import { uploadImage, cloudinaryConfig } from '../config/cloudinary.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Inicializace Cloudinary konfigurace v routách
cloudinaryConfig();

const sendTokenCookie = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });

  const isProd = process.env.NODE_ENV === 'production';

  res.cookie('jwt', token, {
    httpOnly: true,
    secure: isProd, // Na Railway (HTTPS) musí být true
    sameSite: isProd ? 'none' : 'lax', // 'none' povolí přenos cookie mezi Vercel a Railway
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

// POST /api/users/upload
router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Nebyl vybrán žádný soubor' });
    }
    const imageUrl = await uploadImage(req.file.path);
    res.status(200).json({ imageUrl });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/users/register
router.post('/register', async (req, res) => {
  try {
    const { name, surname, email, age, image, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'E-mail je již registrován' });
    }

    const user = await User.create({
      name,
      surname,
      email,
      age: Number(age),
      image: image || 'https://placeholder.com',
      password,
    });

    sendTokenCookie(res, user._id);

    res.status(201).json({
      _id: user._id,
      name: user.name,
      surname: user.surname,
      email: user.email,
      age: user.age,
      image: user.image,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/users/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      sendTokenCookie(res, user._id);
      res.json({
        _id: user._id,
        name: user.name,
        surname: user.surname,
        email: user.email,
        age: user.age,
        image: user.image,
      });
    } else {
      res.status(401).json({ message: 'Neplatný e-mail nebo heslo' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/users/logout
router.post('/logout', (req, res) => {
  res.cookie('jwt', '', {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({ message: 'Odhlášeno' });
});

// GET /api/users/me
router.get('/me', protect, (req, res) => {
  res.status(200).json(req.user);
});

// GET /api/users/
router.get('/', protect, async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
