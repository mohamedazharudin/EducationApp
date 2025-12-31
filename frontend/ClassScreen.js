import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, TouchableOpacity, ActivityIndicator, Alert, Linking } from 'react-native';
// Note: WebView must be installed separately in React Native projects (e.g., npx expo install react-native-webview)
import { WebView } from 'react-native-webview'; 

const { width } = Dimensions.get('window');
const isWideScreen = width >= 768; 

// The endpoint that loads admin-uploaded videos
const API_URL = 'http://192.168.1.5:8000/api/videos';

const INITIAL_SELECTED_VIDEO = { 
    id: 0, 
    title: 'Select a Class from the Playlist', 
    url: 'https://www.youtube.com/embed/gT41b2w6h2A', // Placeholder: Example TED Talk
    duration: '00:00', 
    views: '0 views', 
    time: 'N/A' 
};

/**
 * Converts a standard YouTube URL (watch?v=) or a full URL to an embed URL.
 * This is necessary for WebView to display the video.
 */
const getEmbedUrl = (url) => {
    if (!url) return '';
    
    // Check if it's already an embed URL
    if (url.includes('/embed/')) {
        return url;
    }
    
    // Extract Video ID from common YouTube URLs
    try {
        const urlObj = new URL(url);
        let videoId = urlObj.searchParams.get('v');

        if (videoId) {
            return `https://www.youtube.com/embed/${videoId}?autoplay=0&controls=1&modestbranding=1`;
        }
    } catch (e) {
        // Fallback for non-standard URLs or if URL is malformed
        console.error("URL parsing failed:", e);
    }
    
    return url; 
};


// --- VIDEO PLAYER COMPONENT USING WebView ---
const VideoPlayer = ({ videoUrl, videoTitle }) => {
    const embedUrl = getEmbedUrl(videoUrl);

    if (!embedUrl) {
        return (
            <View style={styles.playerPlaceholder}>
                <Text style={styles.playerText}>Invalid or No Video URL Selected.</Text>
            </View>
        );
    }
    
    return (
        <View style={styles.webViewContainer}>
            <WebView
                allowsFullscreenVideo={true}
                source={{ uri: embedUrl }}
                style={styles.actualVideoPlayer}
                javaScriptEnabled={true}
                domStorageEnabled={true}
                startInLoadingState={true}
                renderLoading={() => (
                    <ActivityIndicator size="large" color="#4F46E5" style={styles.loadingOverlay} />
                )}
            />
        </View>
    );
};
// ------------------------------------


export default function ClassScreen() {
    const [videos, setVideos] = useState([]);
    const [selectedVideo, setSelectedVideo] = useState(INITIAL_SELECTED_VIDEO);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [completedVideos, setCompletedVideos] = useState([]); 

    // Helper to format video data from the API response
    const formatVideoForUI = (video) => ({
        id: video._id,
        title: video.title,
        url: video.url, 
        duration: '58:45', // Mock data, as duration isn't provided by the backend response structure
        views: `${(Math.random() * 5).toFixed(1)}K views`, // Mock data
        time: `Uploaded on ${new Date(video.uploadedAt).toLocaleDateString()}`, // Mock data
    });

    // useEffect for fetching videos - RESTORING ORIGINAL FETCH LOGIC
    useEffect(() => {
        const fetchVideos = async () => {
            try {
                const adminToken = 'mock_admin_token'; 
                const response = await fetch(API_URL, {
                    method: 'GET',
                    headers: { 'Authorization': `Bearer ${adminToken}` }
                });

                const data = await response.json();

                if (response.ok && data.success) {
                    setVideos(data.data);
                    // Select the first video, if available
                    if (data.data.length > 0) {
                        setSelectedVideo(formatVideoForUI(data.data[0]));
                    }
                    setError(null);
                } else {
                    // Handle API error response
                    setError(data.message || 'Failed to fetch videos from the backend.');
                }
            } catch (err) {
                // Handle network error
                console.error("Fetch Error:", err);
                setError('Network Error: Could not connect to the video server at ' + API_URL);
            } finally {
                setLoading(false);
            }
        };
        fetchVideos();
    }, []);

    // Function to simulate video completion and unlock the next one
    const handleVideoComplete = (videoId) => {
        if (!completedVideos.includes(videoId)) {
            setCompletedVideos(prev => [...prev, videoId]);
            Alert.alert("Success", `Lesson ${videoId} marked as complete and the next lesson is unlocked!`);
            
            // Auto-select the next video if it exists
            const currentIndex = videos.findIndex(v => formatVideoForUI(v).id === videoId);
            const nextVideo = videos[currentIndex + 1];
            if (nextVideo) {
                setSelectedVideo(formatVideoForUI(nextVideo));
            }
        } else {
             Alert.alert("Note", `Lesson ${videoId} is already marked as complete.`);
        }
    };
    
    // Function to open video externally
    const handlePlayVideoExternal = () => {
        if (!selectedVideo.url || selectedVideo.id === INITIAL_SELECTED_VIDEO.id) {
            Alert.alert("Error", "Please select a valid video first.");
            return;
        }
        
        Linking.openURL(selectedVideo.url).catch(err => {
            console.error("Failed to open URL:", err);
            Alert.alert("Error", "Could not open the video link externally.");
        });
    };

    // Video List Item Component (defined here to access state and videos array)
    const VideoListItem = ({ video, index }) => {
        const uiVideo = formatVideoForUI(video);
        
        // GATING LOGIC
        const isFirstVideo = index === 0;
        
        // Get the ID of the previous video in the *local* list
        const previousVideoId = index > 0 
            ? formatVideoForUI(videos[index - 1]).id
            : null;

        // Check if the prerequisite video has been completed
        const prerequisiteCompleted = index === 0 || completedVideos.includes(previousVideoId);
        
        const isUnlocked = isFirstVideo || prerequisiteCompleted;
        const isCompleted = completedVideos.includes(uiVideo.id);
        const isActive = selectedVideo.id === uiVideo.id;

        const handleSelect = () => {
            if (isUnlocked) {
                setSelectedVideo(uiVideo);
            } else {
                Alert.alert("Locked Content", "You must complete the previous video to unlock this one.");
            }
        };

        return (
            <TouchableOpacity 
                style={[
                    styles.listItem, 
                    isActive && styles.listItemActive,
                    !isUnlocked && styles.listItemLocked, // Apply locked style
                ]}
                onPress={handleSelect}
                disabled={!isUnlocked} // Disable press if locked
            >
                {/* Visual Icon for Status */}
                <View style={[styles.statusIcon, isCompleted ? styles.statusIconCompleted : !isUnlocked ? styles.statusIconLocked : styles.statusIconActive]}>
                    <Text style={styles.statusText}>
                        {isCompleted ? '✓' : !isUnlocked ? '🔒' : index + 1}
                    </Text>
                </View>
                
                <View style={styles.videoDetails}>
                    <Text 
                        style={[styles.videoTitle, isActive && styles.videoTitleActive, !isUnlocked && styles.videoTitleLocked]} 
                        numberOfLines={2}
                    >
                        {uiVideo.title}
                    </Text>
                    <Text style={styles.videoMeta}>
                        {uiVideo.views} • {uiVideo.duration}
                    </Text>
                </View>
            </TouchableOpacity>
        );
    };

    if (loading || error || videos.length === 0) {
        return (
            <View style={styles.centered}>
                {loading && <ActivityIndicator size="large" color="#4F46E5" />}
                {error && <Text style={styles.errorText}>❌ Error loading videos: {error}</Text>}
                {!loading && !error && videos.length === 0 && <Text style={styles.noDataText}>No videos available.</Text>}
                <Text style={styles.loadingText}>{loading ? "Loading Video Classes..." : ""}</Text>
            </View>
        );
    }
    
    // Check if the current video is completed
    const isVideoCompleted = completedVideos.includes(selectedVideo.id);
    const isPlaceholder = selectedVideo.id === INITIAL_SELECTED_VIDEO.id;

    return (
        <View style={styles.fullScreenContainer}>
            <View style={isWideScreen ? styles.wideLayout : styles.mobileLayout}>
                
                {/* 1. Main Video Player Area (Left/Top) */}
                <View style={styles.mainPlayerArea}>
                    
                    {/* --- VIDEO PLAYER --- */}
                    <VideoPlayer 
                        videoUrl={selectedVideo.url} 
                        videoTitle={selectedVideo.title} 
                    />
                    {/* -------------------- */}

                    <View style={styles.videoInfo}>
                        <Text style={styles.videoMainTitle}>{selectedVideo.title}</Text>
                        <Text style={styles.videoMetaDetails}>
                            TNTJ Classes • {selectedVideo.views}
                        </Text>

                        {/* MARK AS COMPLETE BUTTON */}
                        {!isPlaceholder && (
                            <TouchableOpacity 
                                style={[styles.completeButton, isVideoCompleted ? styles.completeButtonCompleted : styles.completeButtonActive]}
                                onPress={() => handleVideoComplete(selectedVideo.id)}
                                disabled={isVideoCompleted}
                            >
                                <Text style={styles.completeButtonText}>
                                    {isVideoCompleted ? '✅ LESSON COMPLETED' : 'MARK AS COMPLETE TO UNLOCK NEXT'}
                                </Text>
                            </TouchableOpacity>
                        )}
                        {/* END NEW BUTTON */}

                        <View style={styles.actionButtons}>
                            <TouchableOpacity style={styles.actionButton} onPress={() => Alert.alert("Copied!", selectedVideo.url)}>
                                <Text style={styles.actionButtonText}>🔗 Copy URL</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.actionButtonPrimary} onPress={handlePlayVideoExternal}>
                                <Text style={styles.actionButtonTextPrimary}>▶️ Open Externally</Text>
                            </TouchableOpacity>
                        </View>
                        
                        <Text style={styles.descriptionHeader}>Description:</Text>
                        <Text style={styles.descriptionText}>
                            இந்த வகுப்பின் தலைப்பு: {selectedVideo.title}. இந்த வீடியோ {selectedVideo.time} அன்று பதிவேற்றப்பட்டது.
                            {isVideoCompleted && <Text style={{fontWeight: 'bold', color: '#4CAF50'}}>{'\n\n'}You have successfully completed this lesson!</Text>}
                        </Text>
                    </View>
                </View>

                {/* 2. Playlist/Video List Area (Right/Bottom) */}
                <View style={styles.playlistArea}>
                    <Text style={styles.playlistHeader}>
                        வகுப்பு பட்டியல் ({videos.length} Videos) 
                        <Text style={{color: '#4F46E5'}}> ({completedVideos.length} Done)</Text>
                    </Text>
                    <ScrollView style={styles.playlistScroll}>
                        {videos.map((video, index) => (
                            <VideoListItem key={video._id} video={video} index={index} />
                        ))}
                    </ScrollView>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    // Layout and Containers
    fullScreenContainer: { flex: 1, width: '100%', backgroundColor: '#F3F4F6', },
    wideLayout: { flexDirection: 'row', flex: 1, },
    mobileLayout: { flexDirection: 'column', flex: 1, },
    mainPlayerArea: { flex: isWideScreen ? 2 : 1, padding: isWideScreen ? 20 : 10, backgroundColor: '#1F2937', },
    playlistArea: { flex: isWideScreen ? 1 : 1, backgroundColor: '#F9FAFB', borderLeftWidth: isWideScreen ? 1 : 0, borderTopWidth: isWideScreen ? 0 : 1, borderColor: '#E5E7EB', padding: 10, },
    
    // Video Player
    webViewContainer: { width: '100%', aspectRatio: 16 / 9, marginBottom: 15, borderRadius: 8, overflow: 'hidden', backgroundColor: '#000', },
    actualVideoPlayer: { flex: 1, },
    loadingOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
    
    // Video Info
    videoInfo: { paddingBottom: 20, },
    videoMainTitle: { fontSize: 22, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 5, },
    videoMetaDetails: { fontSize: 14, color: '#9CA3AF', marginBottom: 15, },
    descriptionHeader: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF', marginTop: 15, marginBottom: 5, },
    descriptionText: { fontSize: 14, color: '#E5E7EB', lineHeight: 20, },

    // Action Buttons
    actionButtons: { flexDirection: 'row', marginTop: 15, flexWrap: 'wrap', alignItems: 'center' },
    actionButton: { backgroundColor: '#374151', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 20, marginRight: 10, borderWidth: 1, borderColor: '#4B5563', },
    actionButtonText: { fontSize: 14, fontWeight: '600', color: '#D1D5DB', },
    actionButtonPrimary: { backgroundColor: '#EF4444', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 20, marginRight: 10, },
    actionButtonTextPrimary: { color: '#FFFFFF', fontWeight: '600', fontSize: 14, },

    // Complete Button Styles
    completeButton: { 
        paddingVertical: 12, 
        borderRadius: 8, 
        marginTop: 10,
        marginBottom: 10,
        elevation: 3,
    },
    completeButtonActive: { 
        backgroundColor: '#4F46E5', // Indigo for active
    },
    completeButtonCompleted: {
        backgroundColor: '#4CAF50', // Green for completed
    },
    completeButtonText: {
        color: '#FFFFFF',
        fontWeight: '900',
        fontSize: 16,
        textAlign: 'center',
    },

    // Playlist
    playlistHeader: { fontSize: 18, fontWeight: 'bold', color: '#1F2937', marginBottom: 10, paddingHorizontal: 10, },
    playlistScroll: { flex: 1, },
    listItem: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 8, marginBottom: 8, backgroundColor: '#FFFFFF', },
    listItemActive: { backgroundColor: '#E0E7FF', borderLeftWidth: 4, borderLeftColor: '#4F46E5', },
    
    // Locked Playlist Item Style
    listItemLocked: { 
        backgroundColor: '#F3F4F6', 
        opacity: 0.6, 
        borderLeftColor: '#D1D5DB',
        borderLeftWidth: 4,
    },

    // Status Icon and Text
    statusIcon: {
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
        backgroundColor: '#D1D5DB',
    },
    statusIconActive: {
        backgroundColor: '#4F46E5',
    },
    statusIconCompleted: {
        backgroundColor: '#4CAF50',
    },
    statusIconLocked: {
        backgroundColor: '#D1D5DB',
    },
    statusText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 14,
    },

    // Video Details
    videoDetails: { flex: 1, },
    videoTitle: { fontSize: 14, fontWeight: '500', color: '#1F2937', },
    videoTitleActive: { fontWeight: '700', color: '#4F46E5', },
    videoTitleLocked: { color: '#6B7280' },
    videoMeta: { fontSize: 12, color: '#6B7280', marginTop: 4, },

    // Centered Load/Error
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 50, minHeight: 400, backgroundColor: '#FFFFFF', },
    loadingText: { marginTop: 15, fontSize: 18, color: '#4F46E5', },
    errorText: { fontSize: 18, color: '#EF4444', textAlign: 'center', fontWeight: '600', marginBottom: 10, },
    noDataText: { fontSize: 18, color: '#6B7280', textAlign: 'center', }
});