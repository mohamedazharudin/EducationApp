import React, { useState, useEffect } from 'react';
// 🚫 We no longer import React Native components here.
// We assume standard CSS/global styling is applied to the classes below.

// --- CONFIGURATION ---
const API_BASE_URL = 'http://192.168.1.5:8000/api/content'; 
const MOCK_CONTENT_ID = '654321abcd1234ef';
const ADMIN_TOKEN = 'mock_admin_token'; 

/**
 * Component for editing a single content item.
 * Written using standard React/HTML elements for a Web Admin Dashboard.
 */
export default function EditContent({ contentId = MOCK_CONTENT_ID, onEditSuccess, onCancel }) {
    const [title, setTitle] = useState('');
    const [blog, setBlog] = useState('');
    const [existingImageUrl, setExistingImageUrl] = useState('');
    const [newImageFile, setNewImageFile] = useState(null); 
    const [loading, setLoading] = useState(false);
    const [initialLoad, setInitialLoad] = useState(true);

    // --- 1. Fetch Existing Content Data (API Logic Remains the Same) ---
    useEffect(() => {
        const fetchContent = async () => {
            setLoading(true);
            try {
                const response = await fetch(`${API_BASE_URL}/${contentId}`, {
                    method: 'GET',
                    headers: { 'Authorization': `Bearer ${ADMIN_TOKEN}` },
                });

                const data = await response.json();

                if (response.ok && data.success) {
                    const content = data.data;
                    setTitle(content.title || '');
                    setBlog(content.blog || '');
                    setExistingImageUrl(content.imageUrl || 'https://placehold.co/400x200/9CA3AF/FFFFFF?text=No+Image');
                } else {
                    alert(`Error: ${data.message || 'Failed to load content details.'}`);
                }
            } catch (error) {
                alert('Connection Error: Could not connect to the server to fetch content.');
            } finally {
                setLoading(false);
                setInitialLoad(false);
            }
        };
        fetchContent();
    }, [contentId]);
    
    // --- MOCK FUNCTION FOR IMAGE SELECTION ---
    // In a real web app, you would use an input type="file" and read the file object.
    const handleImageSelect = (event) => {
        const file = event.target.files[0];
        if (file) {
            setNewImageFile(file);
            // Optionally create a temporary URL for preview
            const tempUrl = URL.createObjectURL(file);
            setExistingImageUrl(tempUrl);
        }
    };

    // --- 2. Handle Form Submission (Update Logic Remains the Same) ---
    const handleSubmit = async () => {
        if (!title || !blog) {
            alert('Validation: Title and Blog content are required.');
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append('title', title);
            formData.append('blog', blog);
            
            if (newImageFile) {
                // For web, the file object is appended directly
                formData.append('image', newImageFile);
            }

            const response = await fetch(`${API_BASE_URL}/${contentId}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${ADMIN_TOKEN}`,
                    // Content-Type is set automatically by the browser when using FormData
                },
                body: formData,
            });

            const data = await response.json();

            if (response.ok && data.success) {
                alert('Success: Content updated successfully!');
                setNewImageFile(null);
                if (onEditSuccess) onEditSuccess(data.data);
            } else {
                alert(`Update Failed: ${data.message || 'An unknown error occurred during update.'}`);
            }
        } catch (error) {
            alert('Network Error: Could not connect to the server to save changes.');
        } finally {
            setLoading(false);
        }
    };

    if (initialLoad) {
        return (
            <div className="edit-content-centered">
                {/* Simulated ActivityIndicator */}
                <div className="spinner"></div> 
                <p className="loading-text">Loading existing content...</p>
            </div>
        );
    }
    
    return (
        <div className="edit-content-container">
            <h2 className="edit-content-header">✍️ Edit Content: {title || 'Loading...'}</h2>
            
            {/* 1. Title Input */}
            <label className="edit-content-label">Title</label>
            <input
                className="edit-content-input"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter content title"
                disabled={loading}
            />

            {/* 2. Blog/Content Input */}
            <label className="edit-content-label">Blog Content</label>
            <textarea
                className="edit-content-textarea"
                value={blog}
                onChange={(e) => setBlog(e.target.value)}
                placeholder="Write your detailed blog post here"
                rows={10}
                disabled={loading}
            />
            
            {/* 3. Image Input/Preview */}
            <label className="edit-content-label">Image</label>
            <div className="edit-content-image-section">
                
                {/* Image Preview */}
                <img
                    src={existingImageUrl}
                    alt="Current Content"
                    className="edit-content-image-preview"
                />
                
                <input
                    type="file"
                    id="image-upload"
                    className="edit-content-file-input"
                    onChange={handleImageSelect}
                    disabled={loading}
                    accept="image/*"
                />
                <label htmlFor="image-upload" className="edit-content-image-button">
                    {newImageFile ? `Change Image (${newImageFile.name})` : 'Select New Image'}
                </label>

                {newImageFile && (
                    <p className="edit-content-file-status">✅ File ready for upload: {newImageFile.name}</p>
                )}
            </div>

            {/* Action Buttons */}
            <div className="edit-content-button-group">
                <button className="edit-content-cancel-button" onClick={onCancel} disabled={loading}>
                    ❌ Cancel
                </button>
                
                <button className="edit-content-submit-button" onClick={handleSubmit} disabled={loading}>
                    {loading ? (
                        <div className="spinner-small"></div>
                    ) : (
                        '💾 Save Changes'
                    )}
                </button>
            </div>
        </div>
    );
}