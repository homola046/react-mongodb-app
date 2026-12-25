import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/multer.js';

const router = express.Router();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// sendTokenCookie – configured for cross-origin cookie persistence on Vercel
const sendTokenCookie = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });

  const isProd = process.env.NODE_ENV === 'production' || process.env.VERCEL === '1';

  res.cookie('jwt', token, {
    httpOnly: true,
    secure: isProd, // Mandatory for HTTPS on Vercel
    sameSite: isProd ? 'none' : 'lax', // Required for cross-domain cookies between Vercel apps
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
};

// V server/routes/userRoutes.js nahraďte streamToCloudinary tímto kódem:
const streamToCloudinary = (fileBuffer) => {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: 'atelier_avatars',
        resource_type: 'image',
      },
      (error, result) => {
        if (error) {
          console.error('[CLOUDINARY ERROR]:', error);
          return reject(new Error(`Cloudinary: ${error.message}`));
        }
        resolve(result.secure_url);
      }
    );

    uploadStream.end(fileBuffer);
  });
};

// POST /api/users/upload – handles avatar upload from Register.jsx and Dashboard.jsx
router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please select an image file to upload.' });
    }

    const imageUrl = await streamToCloudinary(req.file.buffer);
    // If the user is already signed in, update their profile image in MongoDB immediately
    const token = req.cookies.jwt;
    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const updatedUser = await User.findByIdAndUpdate(
          decoded.userId,
          { image: imageUrl },
          { new: true }
        );
        if (updatedUser) {
          return res.status(200).json({ imageUrl, user: updatedUser });
        }
      } catch (_) {
        // Proceed as unauthenticated upload during registration
      }
    }

    res.status(200).json({ imageUrl });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Cloudinary upload error.' });
  }
});

// POST /api/users/register
router.post('/register', upload.single('image'), async (req, res) => {
  try {
    const { name, surname, email, age, password, confirmPassword, image } = req.body;

    if (!name || !surname || !email || !age || !password || !confirmPassword) {
      return res.status(400).json({ message: 'Please complete all required fields.' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match.' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'An account with this email already exists.' });
    }

    let finalImageUrl = image;
    if (req.file) {
      finalImageUrl = await streamToCloudinary(req.file.path);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      surname,
      email,
      age: Number(age),
      image: finalImageUrl || undefined,
      password: hashedPassword,
    });

    sendTokenCookie(res, user._id);

    res.status(201).json({
      _id: user._id,
      name: user.name,
      surname: user.surname,
      email: user.email,
      age: user.age,
      image: user.image,
      password: user.password,
    });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error during registration.' });
  }
});

// POST /api/users/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
      sendTokenCookie(res, user._id);
      res.json({
        _id: user._id,
        name: user.name,
        surname: user.surname,
        email: user.email,
        age: user.age,
        image: user.image,
        password: user.password,
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password.' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error during sign-in.' });
  }
});

// POST /api/users/logout
router.post('/logout', (req, res) => {
  const isProd = process.env.NODE_ENV === 'production' || process.env.VERCEL === '1';
  res.cookie('jwt', '', {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    path: '/',
    expires: new Date(0),
  });
  res.status(200).json({ message: 'You have been signed out gracefully.' });
});

// GET /api/users/me
router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Unable to retrieve profile.' });
  }
});

// GET /api/users/
router.get('/', protect, async (req, res) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Unable to retrieve member directory.' });
  }
});

export default router;
