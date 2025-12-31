const Video = require('../models/Video'); // Import the Mongoose Model

// @desc    Upload a new video
// @route   POST /api/videos/upload
// @access  Private (Admin only - protected by middleware)
exports.uploadVideo = async (req, res) => {
    try {
        // You can access user data from the token payload via req.user
        console.log(`[Controller] Upload initiated by: ${req.user.name} (${req.user.role})`);
        
        const { title, url } = req.body;

        if (!title || !url) {
            return res.status(400).json({ 
                success: false, 
                message: 'Please provide both title and URL.' 
            });
        }
        
        const newVideo = await Video.create({ title, url });

        res.status(201).json({
            success: true,
            message: 'Video uploaded and saved successfully to MongoDB.',
            data: newVideo
        });

    } catch (error) {
        if (error.code === 11000) { 
            return res.status(400).json({
                success: false,
                message: 'This Video URL already exists in the database.'
            });
        }
        
        res.status(500).json({
            success: false,
            message: 'Server error during upload.',
            error: error.message
        });
    }
};

// @desc    Get all videos
// @route   GET /api/videos
exports.getVideoList = async (req, res) => {
    try {
        const videos = await Video.find().sort({ uploadedAt: -1 });
        res.status(200).json({ success: true, count: videos.length, data: videos });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Could not fetch video list.' });
    }
};