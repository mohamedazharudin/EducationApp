import React, { useState } from 'react';
import './App.css';
import AdminDashboard from './AdminDashboard'; // Import the new Dashboard component

// --- LOGIN/SIGNUP FORM (Kept for consistency) ---
const AuthForm = ({ setLoggedIn }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        
        if (!username || !password) {
            setError('Please enter both username and password.');
            return;
        }

        setLoading(true);
        
        try {
            // Simulate API latency
            await new Promise(resolve => setTimeout(resolve, 1500));

            // --- ADMIN CREDENTIAL CHECK ---
            if (username === 'admin@gmail.com' && password === 'admin123') {
                alert('Login Successful! Redirecting to Admin Dashboard...');
                setLoggedIn(true); // <--- Set state to true to show dashboard
            } else {
                setError('Invalid credentials. Access Denied.');
            }
        } catch (err) {
            setError('Network Error: Could not reach the server.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h2 className="login-header">ADMIN LOGIN PANEL</h2>
                <p className="login-subheader">தமிழ்நாடு தவ்ஹீத் ஜமாஅத் நிர்வாகம்</p>

                <form onSubmit={handleLogin} className="login-form">
                    <div className="input-group">
                        <label htmlFor="username">Username (Email)</label>
                        <input
                            type="email"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter your admin email"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    {error && <p className="error-message">{error}</p>}
                    
                    <button type="submit" disabled={loading} className="login-button">
                        {loading ? 'Logging In...' : 'LOG IN'}
                    </button>
                </form>

                <p className="footer-text">Security access required.</p>
            </div>
        </div>
    );
};
// --- END AUTH FORM ---

function App() {
    // State to track if the admin is logged in
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Function to handle successful login (passed to AuthForm)
    const handleLoginSuccess = () => {
        setIsLoggedIn(true);
    };

    // Function to handle logout (passed to AdminDashboard)
    const handleLogout = () => {
        setIsLoggedIn(false);
        alert('Logged out successfully.');
    };

    return (
        // Render either the Dashboard or the Login Form based on state
        isLoggedIn 
            ? <AdminDashboard onLogout={handleLogout} />
            : <AuthForm setLoggedIn={handleLoginSuccess} />
    );
}

export default App;