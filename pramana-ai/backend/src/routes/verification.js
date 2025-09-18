const express = require('express');
const router = express.Router();
const multer = require('multer');
const verificationController = require('../controllers/verificationController');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    // Accept images, PDFs, and text files
    if (file.mimetype.startsWith('image/') || 
        file.mimetype === 'application/pdf' || 
        file.mimetype === 'text/plain') {
      cb(null, true);
    } else {
      cb(new Error('Only images, PDF, and text files are allowed!'), false);
    }
  }
});

// POST /api/verification/text - Verify text content
router.post('/text', verificationController.verifyText);

// POST /api/verification/file - Verify file content (image or PDF)
router.post('/file', upload.single('user_file'), verificationController.verifyFile);

// POST /api/verification/url - Verify content from URL
router.post('/url', verificationController.verifyUrl);

module.exports = router;