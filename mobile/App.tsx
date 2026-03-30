import "react-native-gesture-handler";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import * as Font from "expo-font";
import {
    SpaceGrotesk_500Medium,
    SpaceGrotesk_700Bold,
} from "@expo-google-fonts/space-grotesk";
import {
    Manrope_400Regular,
    Manrope_600SemiBold,
    Manrope_700Bold,
} from "@expo-google-fonts/manrope";
import { SplashScreen } from "./src/screens/SplashScreen";
import { HomeScreen } from "./src/screens/HomeScreen";
import { GenerationScreen } from "./src/screens/GenerationScreen";
import { ResultsScreen } from "./src/screens/ResultsScreen";
import { colors } from "./src/theme/colors";
import { RootStackParamList } from "./src/types/navigation";

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        background: colors.background,
        card: colors.surfaceContainer,
        text: colors.text,
        primary: colors.primary,
        border: "transparent",
    },
};

export default function App(): React.JSX.Element | null {
    const [fontsLoaded, setFontsLoaded] = useState(false);

    useEffect(() => {
        const loadFonts = async () => {
            await Font.loadAsync({
                "SpaceGrotesk-Medium": SpaceGrotesk_500Medium,
                "SpaceGrotesk-Bold": SpaceGrotesk_700Bold,
                "Manrope-Regular": Manrope_400Regular,
                "Manrope-SemiBold": Manrope_600SemiBold,
                "Manrope-Bold": Manrope_700Bold,
            });
            setFontsLoaded(true);
        };
        loadFonts();
    }, []);

    if (!fontsLoaded) return null;

    return (
        <>
            <StatusBar style="light" />
            <NavigationContainer theme={navTheme}>
                <Stack.Navigator
                    screenOptions={{
                        headerShown: false,
                        contentStyle: { backgroundColor: colors.background },
                        animation: "fade",
                    }}
                >
                    <Stack.Screen name="Splash" component={SplashScreen} />
                    <Stack.Screen name="Home" component={HomeScreen} />
                    <Stack.Screen name="Generation" component={GenerationScreen} />
                    <Stack.Screen name="Results" component={ResultsScreen} />
                </Stack.Navigator>
            </NavigationContainer>
        </>
    );
}
