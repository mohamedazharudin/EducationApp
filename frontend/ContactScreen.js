import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';

const CONTACT_INFO = {
    title: "தமிழ்நாடு தவ்ஹீத் ஜமாஅத்",
    registration: "பதிவு எண் : 333/2003",
    headOffice: "தலைமை அலுவலகம் :",
    address: "எண் : 30, அரண்மனைக்காரன் தெரு, மண்ணடி, சென்னை – 01",
    email: "tntjho@gmail.com",
    phones: [
        "99520 56555",
        "99520 35333",
        "63851 37800"
    ]
};

/**
 * தொடர்புக்கு திரையை வழங்குகிறது.
 */
export default function ContactScreen() {

    const handleEmailPress = () => {
        Linking.openURL(`mailto:${CONTACT_INFO.email}`);
    };

    const handlePhonePress = (phoneNumber) => {
        Linking.openURL(`tel:${phoneNumber.replace(/\s/g, '')}`);
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.header}>தொடர்புக்கு</Text>
            <Text style={styles.subHeader}>Home / தொடர்புக்கு</Text>

            <View style={styles.card}>
                <Text style={styles.title}>{CONTACT_INFO.title}</Text>
                <Text style={styles.text}>{CONTACT_INFO.registration}</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.title}>{CONTACT_INFO.headOffice}</Text>
                <Text style={styles.text}>{CONTACT_INFO.address}</Text>
            </View>

            {/* Email Section */}
            <View style={styles.card}>
                <Text style={styles.title}>மின்னஞ்சல் முகவரி :</Text>
                <TouchableOpacity onPress={handleEmailPress}>
                    <Text style={[styles.text, styles.link]}>{CONTACT_INFO.email}</Text>
                </TouchableOpacity>
            </View>

            {/* Phone Section */}
            <View style={styles.card}>
                <Text style={styles.title}>மொபைல் எண்கள் :</Text>
                {CONTACT_INFO.phones.map((phone, index) => (
                    <TouchableOpacity key={index} onPress={() => handlePhonePress(phone)}>
                        <Text style={[styles.text, styles.link]}>{phone}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        backgroundColor: '#FFFFFF',
    },
    header: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: 5,
    },
    subHeader: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 30,
    },
    card: {
        backgroundColor: '#F3F4F6',
        padding: 20,
        borderRadius: 10,
        marginBottom: 15,
        borderLeftWidth: 5,
        borderLeftColor: '#4F46E5',
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 5,
    },
    text: {
        fontSize: 16,
        color: '#374151',
        lineHeight: 24,
    },
    link: {
        color: '#4F46E5',
        textDecorationLine: 'underline',
        fontWeight: 'bold',
    },
});