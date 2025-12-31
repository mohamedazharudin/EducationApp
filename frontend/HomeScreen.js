import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, Image } from 'react-native';
import Footer from './Footer';
import ContactScreen from './ContactScreen';
import ClassScreen from './ClassScreen'; // ⬅️ Imported the new ClassScreen

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

// Mock Image Import (Use your local import in your project)
const bannerImage = require('./assets/banner.png');

// --- TAMIL MENU ITEMS ---
const menuItems = [
    { key: 'home', title: 'முகப்பு' },
    { key: 'management', title: 'நிர்வாகம்' },
    { key: 'services', title: 'சேவை நிறுவனங்கள்' },
    { key: 'events', title: 'நிர்வாக நிகழ்வுகள்' },
    { key: 'community', title: 'நடுநிலைச் சமுதாயம்' },
    { key: 'majorEvents', title: 'முக்கிய நிகழ்வுகள்' },
    { key: 'class', title: 'வகுப்பு' }, // ⬅️ Changed key from 'matrimony' to 'class' and title to 'வகுப்பு'
    { key: 'contact', title: 'தொடர்புக்கு' },
];

/**
 * Renders the Main Home Screen with a Sidebar, Content Area, and Footer.
 */
export default function HomeScreen({ userId, onLogout }) {
    const [activeItem, setActiveItem] = useState('home');

    // Helper function to get the Tamil title of the active item
    const getActiveTitle = () => {
        return menuItems.find(item => item.key === activeItem)?.title || 'முகப்பு';
    };

    // Function to render the main content based on the active menu item
    const renderContent = () => {
        if (activeItem === 'contact') {
            return <ContactScreen />;
        }

        if (activeItem === 'class') {
            return <ClassScreen />; // ⬅️ Render the new ClassScreen
        }

        // Default content for all other tabs
        return (
            <>
                {/* Content specific to non-contact and non-class tabs */}
                <Text style={styles.contentHeader}>அஸ்ஹர், மீண்டும் வருக!</Text>
                <Text style={styles.contentTitle}>தேர்ந்தெடுக்கப்பட்டது: {getActiveTitle()}</Text>

                <View style={styles.card}>
                    <Text style={styles.cardText}>இது **{getActiveTitle()}**-க்கான பிரதான உள்ளடக்கப் பகுதி.</Text>
                    <Text style={styles.cardDetail}>உண்மையான பயன்பாட்டில், பக்க மெனுவில் தேர்ந்தெடுக்கப்பட்ட உருப்படியின் அடிப்படையில் இந்த பகுதி குறிப்பிட்ட கூறுகளை ஏற்றும்.</Text>
                </View>

                <View style={styles.infoBox}>
                    <Text style={styles.infoText}>இந்த திரை பாதுகாப்பானது (Protected Route). செல்லுபடியாகும் JWT டோக்கனுடன் மட்டுமே பார்க்க முடியும்.</Text>
                </View>
            </>
        );
    };

    // Sidebar Component (Unchanged)
    const Sidebar = () => (
        <View style={styles.sidebar}>
            <Text style={styles.sidebarTitle}>மெனு 📜</Text>
            {menuItems.map((item) => (
                <TouchableOpacity
                    key={item.key}
                    style={[
                        styles.menuItem,
                        activeItem === item.key && styles.menuItemActive,
                    ]}
                    onPress={() => setActiveItem(item.key)}
                >
                    <Text style={[
                        styles.menuItemText,
                        activeItem === item.key && styles.menuItemTextActive,
                    ]}>
                        {item.title}
                    </Text>
                </TouchableOpacity>
            ))}

            <View style={styles.logoutSection}>
                <Text style={styles.userIdTextSmall}>உள்நுழைந்த பயனர்: {userId}</Text>
                <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
                    <Text style={styles.logoutButtonText}>வெளியேறு 🚪</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    // Main Content Area
    const MainContent = () => (
        <ScrollView contentContainerStyle={styles.mainContentScrollContainer} style={styles.mainContent}>

            {/* Banner Image (Appears on all tabs at the top) */}
            <Image
                //source={{ uri: 'https://placehold.co/800x120/4F46E5/FFFFFF/png?text=TNTJ+Banner' }} 
                source={bannerImage}
                style={styles.bannerImage}
                resizeMode="contain"
            />

            {renderContent()}

            <Footer />
        </ScrollView>
    );

    // Main Layout (Responsive - Unchanged)
    return (
        <View style={styles.homeContainer}>
            {isTablet && <Sidebar />}
            <MainContent />
            {!isTablet && (
                <View style={styles.mobileMenu}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        {menuItems.map((item) => (
                            <TouchableOpacity
                                key={item.key}
                                style={[
                                    styles.mobileMenuItem,
                                    activeItem === item.key && styles.mobileMenuItemActive,
                                ]}
                                onPress={() => setActiveItem(item.key)}
                            >
                                <Text style={[
                                    styles.mobileMenuItemText,
                                    activeItem === item.key && styles.mobileMenuItemTextActive,
                                ]}>
                                    {item.title}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                    <TouchableOpacity style={styles.mobileLogoutButton} onPress={onLogout}>
                        <Text style={styles.logoutButtonText}>வெளியேறு</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    homeContainer: {
        flex: 1,
        flexDirection: isTablet ? 'row' : 'column',
        backgroundColor: '#383737ff',
        width: '100%',
    },
    // --- Banner Style ---
    bannerImage: {
        width: '100%',
        height: 100,
        marginBottom: 20,
        borderRadius: 8,
    },
    // --- Sidebar Styles ---
    sidebar: {
        width: 250,
        backgroundColor: '#1d1d1dff',
        borderRightWidth: 1,
        borderRightColor: '#E5E7EB',
        paddingVertical: 20,
        paddingHorizontal: 15,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
    },
    sidebarTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#56b913ff',
        marginBottom: 20,
    },
    menuItem: {
        padding: 12,
        borderRadius: 8,
        marginBottom: 8,
    },
    menuItemActive: {
        backgroundColor: '#208a06ff',
        borderLeftWidth: 4,
        borderLeftColor: '#ffffffff',
    },
    menuItemText: {
        fontSize: 16,
        color: '#929292ff',
    },
    menuItemTextActive: {
        fontWeight: '600',
        color: '#ffffffff',
    },
    logoutSection: {
        marginTop: 'auto',
        paddingTop: 30,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
    },
    userIdTextSmall: {
        fontSize: 12,
        color: '#9CA3AF',
        marginBottom: 10,
    },
    // --- Main Content Styles ---
    mainContent: {
        flex: 1,
    },
    mainContentScrollContainer: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 0,
        justifyContent: 'space-between',
    },
    contentHeader: {
        fontSize: 28,
        fontWeight: '700',
        color: '#1F2937',
        marginBottom: 20,
    },
    contentTitle: {
        fontSize: 22,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 20,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 10,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    cardText: {
        fontSize: 16,
        color: '#1F2937',
        marginBottom: 10,
    },
    cardDetail: {
        fontSize: 14,
        color: '#6B7280',
    },
    infoBox: {
        padding: 15,
        backgroundColor: '#D1FAE5',
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#10B981',
        marginBottom: 20,
    },
    infoText: {
        fontSize: 14,
        color: '#065F46',
    },
    // --- Mobile Menu Styles ---
    mobileMenu: {
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        paddingVertical: 10,
    },
    mobileMenuItem: {
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 20,
        marginHorizontal: 5,
    },
    mobileMenuItemActive: {
        backgroundColor: '#4F46E5',
    },
    mobileMenuItemText: {
        color: '#4B5563',
        fontWeight: '500',
        fontSize: 12,
    },
    mobileMenuItemTextActive: {
        color: '#FFFFFF',
    },
    mobileLogoutButton: {
        backgroundColor: '#EF4444',
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 8,
        marginLeft: 10,
    },
    // --- Shared Logout Button Styles ---
    logoutButton: {
        backgroundColor: '#EF4444',
        padding: 10,
        borderRadius: 8,
        alignItems: 'center',
    },
    logoutButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
});