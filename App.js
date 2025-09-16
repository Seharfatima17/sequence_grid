import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./HomeScreen";
import LevelScreen from "./LevelScreen";
import GameScreen from "./GameScreen";
import CompletionScreen from "./CompletionScreen";

// ✅ SoundManager se import
import { playBackgroundMusic } from "./SoundManager";

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    // App start hote hi background music play ho
    playBackgroundMusic();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Level" component={LevelScreen} />
        <Stack.Screen name="Game" component={GameScreen} />
        <Stack.Screen name="Completion" component={CompletionScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
