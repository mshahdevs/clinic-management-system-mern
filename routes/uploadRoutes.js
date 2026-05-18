import express from 'express';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post('/', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided',
        data: {},
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Image uploaded successfully',
      data: { image: req.file.path },
    });
  } catch (error) {
    console.error('Upload error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error uploading image',
      data: { error: error.message },
    });
  }
});

export default router;
