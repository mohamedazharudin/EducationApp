const mongoose = require('mongoose');

// Define the schema for a Video document
const videoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Video title is required'],
        trim: true,
        maxlength: [200, 'Title cannot be more than 200 characters']
    },
    url: {
        type: String,
        required: [true, 'Video URL is required'],
        trim: true,
        unique: true, // Ensures no duplicate URLs are added
    },
    category: {
        type: String,
        default: 'class', // Default category for TNTJ classes
        enum: ['class', 'event', 'lecture', 'other']
    },
    uploadedAt: {
        type: Date,
        default: Date.now
    },
    isActive: {
        type: Boolean,
        default: true
    }
});

// Create and export the Mongoose model
const Video = mongoose.model('Video', videoSchema);

module.exports = Video;