const express = require('express');
const router = express.Router();
const { uploadVideo, getVideoList } = require('../controllers/videoController');
const { protect, authorize } = require('../middleware/authMiddleware'); // ⬅️ Imported Middleware

// Route for uploading a new video
router.post('/upload', 
    protect,        // 1. Check if the user is logged in (has a valid token)
    authorize(['admin']), // 2. Check if the user has the 'admin' role
    uploadVideo
);

// Route to get all videos (Also requires admin access)
router.get('/', 
    protect, 
    authorize(['admin']), 
    getVideoList
);

module.exports = router;