import React, { useState } from 'react';
import ManageVideos from './ManageVideos';
import EditContent from './EditContent'; // ⬅️ IMPORT NEW COMPONENT

const AdminDashboard = ({ onLogout }) => {
    const [activeTab, setActiveTab] = useState('overview');
    
    // Define dashboard menu items
    const menuItems = [
        { key: 'overview', name: 'Dashboard Overview 📊' },
        { key: 'users', name: 'Manage Users 👥' },
        { key: 'videos', name: 'Manage Videos 🎬' }, 
        { key: 'content', name: 'Edit Content 📝' }, // Key 'content'
    ];

    /**
     * Renders content based on the active tab selected in the sidebar.
     */
    const renderContent = () => {
        switch (activeTab) {
            case 'users':
                return <h3 className="content-title">Manage Users: View, Edit, or Delete members.</h3>;
            case 'videos':
                return <ManageVideos />;
            case 'content':
                // ⬅️ RENDER THE NEW COMPONENT
                return <EditContent contentId="654321abcd1234ef" />; 
            case 'overview':
            default:
                return (
                    <div className="overview-content">
                        <h3 className="content-title">Welcome to TNTJ Admin Panel!</h3>
                        {/* ... (rest of overview content) ... */}
                        <div className="stats-grid">
                            <div className="stat-card">Total Users: 5,123</div>
                            <div className="stat-card">Pending Approvals: 12</div>
                            <div className="stat-card">Videos Live: 45</div>
                        </div>
                    </div>
                );
        }
    };
    
    // ... (rest of the component remains the same)
    return (
        <div className="dashboard-container">
            {/* ... (Sidebar and Main Content structure) ... */}
            <div className="sidebar">
                <h2 className="logo">TNTJ Admin</h2>
                <nav className="nav-menu">
                    {menuItems.map(item => (
                        <div
                            key={item.key}
                            className={`nav-item ${activeTab === item.key ? 'active' : ''}`}
                            onClick={() => setActiveTab(item.key)}
                        >
                            {item.name}
                        </div>
                    ))}
                </nav>
                <button onClick={onLogout} className="logout-button">
                    Logout 🚪
                </button>
            </div>

            <div className="main-content">
                <header className="dashboard-header">
                    <h1>{menuItems.find(item => item.key === activeTab)?.name}</h1>
                </header>
                <div className="content-area">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;