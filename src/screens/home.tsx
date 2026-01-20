import React, { useState } from 'react';
import { Text, View, Button } from 'react-native';

type CatProps = {
    name: string;
}

// Cat component tracks a single cat's hunger and updates the UI accordingly.
const Cat = (props: CatProps) => {
    // Track whether the cat still wants food so the button and text can react.
    const [isHungry, setIsHungry] = useState(true);

    return (
        <View style={{ flex: 1, justifyContent: "center", alignContent: "center" }}>
            <Text>Hello, I am {props.name}, and I am {isHungry ? "hungry" : "full"}!</Text>
            <Button
                onPress={() => {
                    // Feeding the cat toggles the state and updates labels/disabled state.
                    setIsHungry(false);
                }}
                disabled={!isHungry}
                title={isHungry ? "Give me food please!" : "Thank you!"}
            />
        </View>
    );
};

// Home assembles multiple Cat instances so we can observe shared behavior.
const Home = () => {
    return (
        <>
            <Cat name='Tom' />
            <Cat name='Butch' />
        </>
    );
};

export default Home;
