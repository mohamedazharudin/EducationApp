import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert, Image } from 'react-native';
// --- Import the new HomeScreen component ---
import HomeScreen from './HomeScreen'; 

// --- CONFIGURATION ---
const API_BASE_URL = 'http://192.168.1.5:8000/api'; 

// IMPORTANT: Replace this with the actual path to your image file. 
// Assuming 'banner.png' is located in the assets folder:
const bannerImage = require('./assets/banner.png'); 

// --- CORE APPLICATION COMPONENT ---
export default function App() {
    const [authToken, setAuthToken] = useState(null);
    const [currentScreen, setCurrentScreen] = useState('login'); 
    const [loading, setLoading] = useState(false);
    const [userId, setUserId] = useState(null);

    // Component to render based on authentication status and current screen
    let content;
    if (authToken) {
        content = <HomeScreen userId={userId} onLogout={() => { setAuthToken(null); setUserId(null); setCurrentScreen('login'); }} />;
    } else {
        switch (currentScreen) {
            case 'signup':
                content = <AuthForm isSignup={true} setCurrentScreen={setCurrentScreen} setAuthToken={setAuthToken} setLoading={setLoading} loading={loading} setUserId={setUserId} />;
                break;
            case 'login':
            default:
                content = <AuthForm isSignup={false} setCurrentScreen={setCurrentScreen} setAuthToken={setAuthToken} setLoading={setLoading} loading={loading} setUserId={setUserId} />;
                break;
        }
    }

    return (
        <View style={styles.container}>
            
            {loading && (
                <View style={styles.loadingOverlay}>
                    <ActivityIndicator size="large" color="#4F46E5" />
                    <Text style={styles.loadingText}>Loading...</Text>
                </View>
            )}
            <View style={styles.contentWrapper}>
                {/* --- BANNER IMAGE SECTION --- */}
                {!authToken && ( // Show banner only on login/signup screens
                    <>
                        {/* NOTE: Since I cannot access your local file system, 
                           I'm using a placeholder image logic. In your local project, 
                           uncomment the 'bannerImage' line above and use the Image component below.
                        */}
                        <Image
                            source={bannerImage} // Use this line in your local project
                            // source={bannerImage} // Use this line in your local project
                            style={styles.bannerImage}
                            resizeMode="contain"
                        />
                    
                    </>
                )}
                {/* --- END BANNER IMAGE SECTION --- */}
                {content}
            </View>
        </View>
    );
}


// --- LOGIN/SIGNUP FORM (Kept here for the authentication view) ---
const AuthForm = ({ isSignup, setCurrentScreen, setAuthToken, setLoading, loading, setUserId }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
const [isPasswordVisible, setIsPasswordVisible] = useState(false); 
    const title = isSignup ? 'Create Account' : 'Welcome Back';
    const buttonText = isSignup ? 'Sign Up' : 'Log In';
    const switchText = isSignup ? 'Already have an account? Log In' : "Don't have an account? Sign Up";

    const handleSubmit = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please enter both email and password.');
            return;
        }

        setLoading(true);
        const endpoint = isSignup ? 'signup' : 'login';

        try {
            const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (data.success) {
                setAuthToken(data.token);
                setUserId(data.userId);
                Alert.alert('Success', data.message);
            } else {
                Alert.alert('Authentication Failed', data.message || 'An unknown error occurred.');
            }
        } catch (error) {
            console.error('Network or Server Error:', error);
            Alert.alert('Connection Error', 'Could not connect to the server. Ensure your Node server is running and API_BASE_URL is correct.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.authContainer}>
            <Text style={styles.title}>{title}</Text>
            <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#A1A1AA" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" accessibilityLabel="Email input" />
             <View style={styles.passwordInputContainer}>
                <TextInput 
                    style={styles.passwordInputField} 
                    placeholder="Password" 
                    placeholderTextColor="#A1A1AA" 
                    value={password} 
                    onChangeText={setPassword} 
                    // TOGGLE VISIBILITY based on state
                    secureTextEntry={!isPasswordVisible} 
                    accessibilityLabel="Password input" 
                />
                
                {/* Toggle Button */}
                <TouchableOpacity 
                    style={styles.passwordToggle} 
                    onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                >
                    <Text style={styles.toggleIcon}>
                        {/* Change icon based on state */}
                        {isPasswordVisible ? '👁️' : '🔒'}
                    </Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
                <Text style={styles.buttonText}>{buttonText}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.switchButton} onPress={() => setCurrentScreen(isSignup ? 'login' : 'signup')} disabled={loading}>
                <Text style={styles.switchButtonText}>{switchText}</Text>
            </TouchableOpacity>
        </View>
    );
};


// --- STYLES ---
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#383737ff',
        justifyContent: 'flex-start', 
        alignItems: 'center',
        paddingTop: 0,
        minHeight: '100vh', 
    },
    header: {
        width: '100%',
        backgroundColor: '#4F46E5',
        paddingVertical: 15,
        alignItems: 'center',
        marginBottom: 0, 
    },
    headerText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    contentWrapper: {
        flex: 1,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 30, // Added padding to separate from the top header
    },
    // --- NEW BANNER STYLES ---
    bannerImage: {
        width: '90%',
        maxWidth: 400,
        height: 100, // Fixed height for the banner
        borderRadius: 8,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    bannerText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#4B5563',
        marginBottom: 20,
    },
    // --- Existing Styles ---
    loadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    loadingText: {
        marginTop: 10,
        color: '#4F46E5',
        fontWeight: '600',
    },
    authContainer: {
        width: '90%',
        maxWidth: 400,
        padding: 30,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        height: 50,
        borderColor: '#E5E7EB',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 15,
        backgroundColor: '#F9FAFB',
        fontSize: 16,
        color: '#1F2937',
        outlineWidth: 0, 
    },
    button: {
        backgroundColor: '#4F46E5',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
        shadowColor: '#4F46E5',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.4,
        shadowRadius: 3,
        elevation: 5,
        cursor: 'pointer',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
    },
    switchButton: {
        marginTop: 20,
        alignItems: 'center',
        cursor: 'pointer',
    },
    switchButtonText: {
        color: '#4F46E5',
        fontSize: 14,
        textDecorationLine: 'underline',
    },
     passwordInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 50,
        borderColor: '#E5E7EB',
        borderWidth: 1,
        borderRadius: 8,
        marginBottom: 15,
        backgroundColor: '#F9FAFB',
    },
       passwordToggle: {
        paddingHorizontal: 15,
        height: '100%',
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    passwordInputField: {
        flex: 1,
        height: '100%',
        paddingHorizontal: 15,
        fontSize: 16,
        color: '#1F2937',
        outlineWidth: 0, 
    },
});
