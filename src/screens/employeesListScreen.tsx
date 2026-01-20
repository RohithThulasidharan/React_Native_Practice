import React from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";

import { useFetchEmployees } from "../hooks/useFetchEmployees";
import { Employee } from "../models/employee";

export const EmployeesListScreen = () => {
    const { employees, loading, error } = useFetchEmployees();

    const renderEmployee = ({ item }: { item: Employee }) => {
        return (
            <View style={styles.item}>
                <Text style={styles.name}>
                    {item.first_name} {item.last_name}
                </Text>
                <Text style={styles.email}>{item.email}</Text>
                <Text style={styles.salary}>Salary: ${item.salary}</Text>
            </View>
        );
    }

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#007AFF" />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.center}>
                <Text style={styles.error}>{error}</Text>
            </View>
        );
    }

    return (<FlatList
        data={employees}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderEmployee}
        contentContainerStyle={employees.length === 0 ? styles.center : {}}
        ListEmptyComponent={<Text>No employees found.</Text>}
    />);
};

const styles = StyleSheet.create({
    item: {
        padding: 16,
        borderBottomColor: '#ccc',
        borderBottomWidth: 1,
    },
    name: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    email: {
        color: '#555',
    },
    salary: {
        color: '#333',
        marginTop: 4,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    error: {
        color: 'red',
        fontSize: 16,
    },
});