
type ContactItemModel = {
    name: string;
    id?: string;
    phoneNumber: string;
    isOnline?: boolean;
    onPress?: any;
}



import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const ContactItem = (props: ContactItemModel) => {
    const { name, phoneNumber, isOnline, onPress } = props;
    return (
        <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
            {/* Left Side: Name and Number */}
            <View style={styles.infoContainer}>
                <Text style={styles.name}>{name}</Text>
                <Text style={styles.number}>{phoneNumber}</Text>
            </View>

            {/* Right Side: Status Indicator */}
            <View style={styles.statusContainer}>
                <View
                    style={[
                        styles.statusDot,
                        { backgroundColor: isOnline ? '#4CAF50' : '#BDBDBD' } // Green vs Gray
                    ]}
                />
                <Text style={styles.statusText}>
                    {isOnline ? 'Online' : 'Offline'}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 20,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    infoContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    number: {
        fontSize: 14,
        color: '#666',
    },
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusDot: {
        width: 12,
        height: 12,
        borderRadius: 6, // Makes it round
        marginRight: 6,
    },
    statusText: {
        fontSize: 12,
        color: '#888',
    },
});

export default ContactItem;