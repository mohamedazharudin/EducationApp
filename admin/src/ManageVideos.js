import React, { useState } from 'react';

// --- UPDATED API URL (Ensure your Node server runs on port 3000) ---
const API_URL = 'http://192.168.1.5:8000/api/videos/upload'; 
// -------------------------------------------------------------------

const ManageVideos = () => {
    const [videoTitle, setVideoTitle] = useState('');
    const [videoUrl, setVideoUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    /**
     * Handles the form submission and makes an authenticated request to the backend.
     */
    const handleUpload = async (e) => {
        e.preventDefault();
        setMessage('');

        if (!videoTitle || !videoUrl) {
            setMessage({ type: 'error', text: 'Please fill in both video title and URL.' });
            return;
        }

        setLoading(true);

        const newVideo = {
            title: videoTitle,
            url: videoUrl,
        };

        try {
            // NOTE: In a real app, replace 'mock_admin_token' with the actual JWT 
            // token received during login.
            const adminToken = 'mock_admin_token'; 

            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    // Pass the authentication token in the Authorization header
                    'Authorization': `Bearer ${adminToken}` 
                },
                body: JSON.stringify(newVideo),
            });

            const data = await response.json();
            
            if (response.ok) {
                setMessage({ type: 'success', text: `Video "${data.data.title}" saved successfully! (ID: ${data.data._id})` });
                setVideoTitle('');
                setVideoUrl('');
            } else {
                // Handles 401 (Unauthorized) or 403 (Forbidden) errors from middleware
                setMessage({ type: 'error', text: data.message || 'Upload failed. Check console for details.' });
            }

        } catch (err) {
            setMessage({ type: 'error', text: 'Network Error: Could not connect to the backend server (Is it running?).' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="video-management-container">
            <h3 className="component-header">Upload New Class Video</h3>
            <p className="component-subtitle">Enter the video details and click upload to save the data to the database.</p>
            
            <form onSubmit={handleUpload} className="upload-form">
                
                {/* Video Title Input */}
                <div className="input-group-video">
                    <label htmlFor="videoTitle">Video Title</label>
                    <input
                        type="text"
                        id="videoTitle"
                        value={videoTitle}
                        onChange={(e) => setVideoTitle(e.target.value)}
                        placeholder="e.g., திருக்குர்ஆன் அடிப்படை வகுப்பு 1: தவ்ஹீத்"
                        required
                    />
                </div>

                {/* Video URL Input */}
                <div className="input-group-video">
                    <label htmlFor="videoUrl">Video URL</label>
                    <input
                        type="url"
                        id="videoUrl"
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                        placeholder="e.g., https://www.youtube.com/watch?v=xxxxxxxx"
                        required
                    />
                </div>

                {/* Status Message */}
                {message && (
                    <p className={`status-message ${message.type === 'error' ? 'error' : 'success'}`}>
                        {message.text}
                    </p>
                )}

                {/* Submit Button */}
                <button type="submit" disabled={loading} className="upload-button">
                    {loading ? 'SAVING...' : 'UPLOAD TO MONGODB'}
                </button>
            </form>
        </div>
    );
};

export default ManageVideos;