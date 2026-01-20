import React, { useState } from "react";
import { Text, TextInput, View } from "react-native";

export const NumberTranslator = () => {
    const [text, setText] = useState("");

    return (
        <View style={{ flex: 1, justifyContent: "center" }}>
            <TextInput
                placeholder="Enter text"
                defaultValue={text}
                onChangeText={(newText) => setText(newText)}
                style={{
                    height: 40,
                    padding: 5,
                    marginHorizontal: 8,
                    borderWidth: 1
                }}
            />
            <Text style={{ padding: 10, fontSize: 42 }}>
                {
                    text
                        .split(" ")
                        .map(word => word && word.length)
                        .join(" ")
                }
            </Text>
        </View>
    );
};
