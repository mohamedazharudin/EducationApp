import React from 'react';
import { View, Text, StyleSheet, Linking, TouchableOpacity, Alert } from 'react-native';

export default function Footer() {
    return (
        <View style={styles.footerContainer}>
            {/* Head Office Information */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>TNTJ Head Office</Text>
                <Text style={styles.text}>30, Armenian Street, Mannady,</Text>
                <Text style={styles.text}>Chennai - 600001</Text>
            </View>

            {/* Social Media Links */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>TNTJ Social Media</Text>
                <View style={styles.socialLinksContainer}>
                    <TouchableOpacity onPress={() => Linking.openURL('https://www.facebook.com/tntjofficial')} style={styles.socialLink}>
                        <Text style={styles.linkText}>Facebook</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => Linking.openURL('https://twitter.com/tntjho')} style={styles.socialLink}>
                        <Text style={styles.linkText}>X</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => Linking.openURL('https://www.youtube.com/user/tntjho')} style={styles.socialLink}>
                        <Text style={styles.linkText}>YouTube</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => Linking.openURL('https://www.instagram.com/tntjofficial/')} style={styles.socialLink}>
                        <Text style={styles.linkText}>Instagram</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => Linking.openURL('https://www.threads.net/@tntjofficial')} style={styles.socialLink}>
                        <Text style={styles.linkText}>Threads</Text>
                    </TouchableOpacity>
                    {/* Add WhatsApp and Telegram if you have specific group links */}
                    <TouchableOpacity onPress={() => Alert.alert('WhatsApp', 'WhatsApp link not provided yet.')} style={styles.socialLink}>
                        <Text style={styles.linkText}>WhatsApp</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => Alert.alert('Telegram', 'Telegram link not provided yet.')} style={styles.socialLink}>
                        <Text style={styles.linkText}>Telegram</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Students Wing */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Students Wing</Text>
                 <TouchableOpacity onPress={() => Linking.openURL('https://www.facebook.com/tntjstudents')} style={styles.socialLink}>
                    <Text style={styles.linkText}>Facebook</Text>
                </TouchableOpacity>
                <Text style={styles.text}>Tweets by tntjho</Text> {/* This is a text placeholder, as embedding live tweets is complex in RN */}
            </View>

            <Text style={styles.copyrightText}>&copy; {new Date().getFullYear()} TNTJ. All rights reserved.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    footerContainer: {
        backgroundColor: '#1F2937', // Dark background for the footer
        paddingVertical: 30,
        paddingHorizontal: 20,
        width: '100%',
        alignItems: 'center',
        marginTop: 'auto', // Pushes footer to the bottom
    },
    section: {
        marginBottom: 20,
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#F9FAFB',
        marginBottom: 10,
    },
    text: {
        fontSize: 14,
        color: '#D1D5DB',
        textAlign: 'center',
        lineHeight: 20,
    },
    socialLinksContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap', // Allow links to wrap
        justifyContent: 'center',
        marginTop: 5,
    },
    socialLink: {
        marginHorizontal: 8,
        marginVertical: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 5,
        backgroundColor: '#374151',
    },
    linkText: {
        fontSize: 14,
        color: '#93C5FD', // Light blue for links
        textDecorationLine: 'underline',
    },
    copyrightText: {
        marginTop: 30,
        fontSize: 12,
        color: '#9CA3AF',
    },
});