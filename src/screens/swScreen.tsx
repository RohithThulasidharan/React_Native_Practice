import React from "react";
import { View, Text, ActivityIndicator } from "react-native";
import { usePeople } from "../hooks/useSWPeople";
import { SWPeopleList } from "../components/swPersonListItem";

export const SWScreen = () => {
    const { people, loading, error } = usePeople();
    console.log("Presenting SWScreen");
    console.log(`people: ${people}`);
    console.log(`loading: ${loading}`);
    console.log(`error: ${error}`);

    if (loading) {
        return (
            <View>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    if (error) {
        return (
            <View>
                <Text>{error}</Text>
            </View>
        );
    }

    return (
        <View style={{ flex: 1 }}>
            <SWPeopleList people={people} />
        </View>
    );
};

