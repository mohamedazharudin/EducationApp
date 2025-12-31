const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Content title is required'],
        trim: true,
        maxlength: [300, 'Title cannot exceed 300 characters']
    },
    blog: {
        type: String,
        required: [true, 'Blog content is required']
    },
    imageUrl: {
        type: String,
        default: '/images/default.jpg' // Path to the saved image file
    },
    createdBy: {
        type: mongoose.Schema.ObjectId,
        ref: 'User', // Assuming you have a User model for the admin
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Content = mongoose.model('Content', contentSchema);

module.exports = Content;