import React from "react";
import { FlatList, Text, StyleSheet, View } from "react-native";
import { StarWarsPerson } from "../models/movie";

type SWPeopleListProps = {
    people: StarWarsPerson[];
};


export const SWPeopleList = ({ people }: SWPeopleListProps) => {
    return (<FlatList
        data={people}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => {
            return (<View style={styles.item}>
                <Text style={styles.name}>{item.name}</Text>
            </View>)
        }}
    />);
};


const styles = StyleSheet.create({
    item: {
        padding: 16,
        borderBottomWidth: 1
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
})