import multer from 'multer';
import os from 'os';

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, os.tmpdir()); // Bezpečná dočasná složka v cloudu
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Povoleny jsou pouze obrázky'), false);
  }
};

const upload = multer({ storage, fileFilter });
export default upload;
