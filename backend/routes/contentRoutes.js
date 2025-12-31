const express = require('express');
const router = express.Router();
const multer = require('multer'); // File upload middleware (npm install multer)
const path = require('path');
const { protect, authorize } = require('../middleware/authMiddleware');
const Content = require('../models/Content'); // Import Content Model

// --- MULTER SETUP for File Uploads ---
// Define storage destination and filename
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // NOTE: Ensure this directory exists!
        cb(null, path.join(__dirname, '../public/uploads/content')); 
    },
    filename: (req, file, cb) => {
        // Naming convention: contentID-timestamp.ext
        const ext = path.extname(file.originalname);
        cb(null, `content-${Date.now()}${ext}`); 
    }
});

// Initialize Multer upload handler
const upload = multer({ storage: storage });

// --- Controller Functions (Defined here for simplicity, typically in a controller file) ---

// @route   POST /api/content/
// @desc    Create new content (Handles file upload)
exports.createContent = async (req, res) => {
    // req.file contains the image info if uploaded
    // req.body contains the title and blog text
    try {
        const { title, blog } = req.body;
        
        // 1. Get image path (if file was uploaded)
        let imageUrl = req.file ? `/uploads/content/${req.file.filename}` : undefined;

        // 2. Create the new document
        const newContent = await Content.create({
            title,
            blog,
            imageUrl: imageUrl,
            createdBy: req.user.id // ID attached by the 'protect' middleware
        });

        res.status(201).json({ success: true, message: 'Content created successfully.', data: newContent });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error during content creation.' });
    }
};

// @route   GET /api/content/:id
// @desc    Get a single content item (Mocked response for now)
exports.getContentById = async (req, res) => {
    try {
        // In a real app: const content = await Content.findById(req.params.id);
        
        // MOCK Response to ensure frontend can load initial data:
        const mockContent = {
            _id: req.params.id,
            title: "Mock Title: நடுநிலைச் சமுதாயம்",
            blog: "இது நிர்வாகம் திருத்தக்கூடிய ஒரு மாதிரி வலைப்பதிவு உள்ளடக்கம் ஆகும். இங்கு உங்களால் தலைப்பு மற்றும் விளக்கத்தை திருத்த முடியும்.",
            imageUrl: 'https://placehold.co/400x200/4F46E5/FFFFFF/png?text=Current+Blog+Image' 
        };
        
        res.status(200).json({ success: true, data: mockContent });
    } catch (error) {
        res.status(404).json({ success: false, message: 'Content not found.' });
    }
};

// @route   PUT /api/content/:id
// @desc    Update existing content (Handles file upload)
exports.updateContent = async (req, res) => {
    // req.file contains the image info if uploaded
    // req.body contains the title and blog text
    try {
        const { title, blog } = req.body;
        const contentId = req.params.id;
        let updateData = { title, blog };

        // 1. Check for new image upload
        if (req.file) {
            updateData.imageUrl = `/uploads/content/${req.file.filename}`;
            // Optional: Implement logic here to delete the old image file from the server
        }

        // 2. Find and update the content (In a real app, use Content.findByIdAndUpdate)
        // const updatedContent = await Content.findByIdAndUpdate(contentId, updateData, { new: true, runValidators: true });
        
        // MOCK Response for success:
        const mockResponse = { title, blog, imageUrl: updateData.imageUrl || 'Existing URL' };
        
        res.json({ success: true, message: 'Content updated successfully.', data: mockResponse });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Update failed.' });
    }
};

// --- Route Definitions ---
// Note: 'image' is the field name expected by Multer
router.post('/', protect, authorize(['admin']), upload.single('image'), exports.createContent);
router.get('/:id', protect, authorize(['admin']), exports.getContentById); 
router.put('/:id', protect, authorize(['admin']), upload.single('image'), exports.updateContent);

module.exports = router;