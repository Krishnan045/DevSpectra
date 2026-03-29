// src/routes/contact.js
import { Router } from 'express';
import multer from 'multer';
import rateLimit from 'express-rate-limit';
import { sendMessage, submitInquiry, submitJobApplication, submitGeneralApplication } from '../controllers/contactController.js';

const router = Router();

// Multer: memory storage for S3 upload
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF and DOC/DOCX files are allowed.'));
    }
  },
});

const formLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 8,
  message: { success: false, message: 'Too many submissions. Please wait 10 minutes.' },
});

router.post('/message', formLimiter, sendMessage);
router.post('/inquiry', formLimiter, submitInquiry);
router.post('/apply', formLimiter, upload.single('resume'), submitJobApplication);
router.post('/general-apply', formLimiter, upload.single('resume'), submitGeneralApplication);

// Multer error handler
router.use((err, req, res, next) => {
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ success: false, message: 'File too large. Maximum size is 10MB.' });
  }
  if (err.message) {
    return res.status(400).json({ success: false, message: err.message });
  }
  next(err);
});

export default router;
