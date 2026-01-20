import React, { useState, useEffect } from 'react';
import { FlatList, Image, ScrollView, Text, View } from 'react-native';
import ContactItem from '../components/listItem';
import useLiveContacts from '../hooks/useLiveContacts';

export const Scroll = () => {
    const contactsData = [
        { id: '1', name: 'Alice Johnson', number: '+1 555-0101', isOnline: true },
        { id: '2', name: 'Bob Smith', number: '+1 555-0102', isOnline: false },
        { id: '3', name: 'Charlie Davis', number: '+1 555-0103', isOnline: true },
    ];
    const [contactxxxsList, setContacts] = useState(contactsData);

    const contactsList = useLiveContacts(contactsData, 2000)

    return (
        <ScrollView>
            <Text>Hello,World!</Text>
            {/* {
                Array.from({ length: 20 }).map((_, i) => {
                    return <Text>Hi, {i}</Text>
                })
            } */}

            <FlatList
                data={contactsList}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <ContactItem
                        name={item.name}
                        phoneNumber={item.number}
                        isOnline={item.isOnline}
                        onPress={() => console.log(`Clicked on ${item.name}`)}
                    />
                )}
            ></FlatList>
        </ScrollView>
    );
};
