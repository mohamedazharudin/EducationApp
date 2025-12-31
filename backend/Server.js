// --- REQUIRED: Run 'npm install express mongoose bcryptjs jsonwebtoken cors' in your backend directory ---

const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const videoRoutes = require('./routes/videoRoutes');
const contentRoutes = require('./routes/contentRoutes');

const app = express();
const PORT = 8000;
const JWT_SECRET = 'your_super_secret_key_change_me_in_production'; // IMPORTANT: Use a complex, environment variable here!

// Middleware
app.use(cors()); // Allows your React Native app to communicate with the server
app.use(express.json()); // Parses incoming JSON requests
app.use('/api/videos', videoRoutes); // Video routes
app.use('/api/content', contentRoutes); // ⬅️ NEW ROUTE MOUNT

// --- MONGODB CONNECTION ---
// IMPORTANT: Replace this placeholder with your actual MongoDB connection string.
const MONGODB_URI = 'mongodb://localhost:27017/tntj_db'; // Example for local Mongo. For Atlas, use your cluster URI.

mongoose.connect(MONGODB_URI)
    .then(() => console.log('MongoDB connected successfully.'))
    .catch(err => console.error('MongoDB connection error:', err));

// --- USER MODEL (SCHEMA) ---
const UserSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model('User', UserSchema);

// --- ROUTES ---

// 1. SIGNUP Route
app.post('/api/signup', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if user already exists
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ success: false, message: 'User already exists.' });
        }

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new user
        user = new User({
            email,
            password: hashedPassword,
        });

        await user.save();

        // Generate JWT token upon successful signup
        const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '1h' });

        res.status(201).json({
            success: true,
            message: 'User registered successfully.',
            token,
            userId: user._id
        });

    } catch (err) {
        console.error('Signup Error:', err.message);
        res.status(500).json({ success: false, message: 'Server error during signup.' });
    }
});

// 2. LOGIN Route
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check for user existence
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ success: false, message: 'Invalid Credentials.' });
        }

        // Compare provided password with hashed password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: 'Invalid Credentials.' });
        }

        // Generate JWT token upon successful login
        const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '1h' });

        res.json({
            success: true,
            message: 'Login successful.',
            token,
            userId: user._id
        });

    } catch (err) {
        console.error('Login Error:', err.message);
        res.status(500).json({ success: false, message: 'Server error during login.' });
    }
});

// 3. Simple protected route (Optional, for testing)
const authMiddleware = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) {
        return res.status(401).json({ message: 'No token, authorization denied.' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (e) {
        res.status(401).json({ message: 'Token is not valid.' });
    }
};

app.get('/api/protected', authMiddleware, (req, res) => {
    res.json({ message: `Access granted for user ID: ${req.user.userId}` });
});


// --- SERVER STARTUP ---
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});