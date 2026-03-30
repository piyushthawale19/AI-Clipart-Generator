import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useEffect, useRef } from "react";
import { Animated, Easing, Platform, StyleSheet, Text, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useAuthStore } from "../store/authStore";
import { colors, fonts, shadows } from "../theme/colors";
import { RootStackParamList } from "../types/navigation";

const useNative = Platform.OS !== "web";

type Props = NativeStackScreenProps<RootStackParamList, "Splash">;

export const SplashScreen = ({ navigation }: Props): React.JSX.Element => {
    const fadeIn = useRef(new Animated.Value(0)).current;
    const logoScale = useRef(new Animated.Value(0.8)).current;
    const progressWidth = useRef(new Animated.Value(0)).current;
    const bootstrap = useAuthStore((state) => state.bootstrap);

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeIn, {
                toValue: 1,
                duration: 1000,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: useNative,
            }),
            Animated.spring(logoScale, {
                toValue: 1,
                tension: 60,
                friction: 8,
                useNativeDriver: useNative,
            }),
        ]).start();

        Animated.timing(progressWidth, {
            toValue: 1,
            duration: 2800,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: false,
        }).start();

        const timer = setTimeout(() => {
            bootstrap().finally(() => {
                navigation.replace("Home");
            });
        }, 3000);

        return () => clearTimeout(timer);
    }, [bootstrap, navigation, fadeIn, logoScale, progressWidth]);

    return (
        <View style={styles.container}>
            <View style={styles.ambientGlow} />

            <Animated.View style={[styles.content, { opacity: fadeIn, transform: [{ scale: logoScale }] }]}>
                <View style={styles.logoBox}>
                    <MaterialIcons name="auto-awesome" size={48} color={colors.primary} />
                </View>

                <Text style={styles.brandName}>Clipify AI</Text>
                <Text style={styles.tagline}>Create your AI clipart instantly</Text>

                <View style={styles.progressTrack}>
                    <Animated.View
                        style={[
                            styles.progressFill,
                            {
                                width: progressWidth.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: ["0%", "100%"],
                                }),
                            },
                        ]}
                    />
                </View>
            </Animated.View>

            <Animated.View style={[styles.footer, { opacity: fadeIn }]}>
                <Text style={styles.footerText}>POWERED BY CREATIVE INTELLIGENCE V2.0</Text>
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        alignItems: "center",
        justifyContent: "center",
    },
    ambientGlow: {
        position: "absolute",
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: "rgba(196,192,255,0.06)",
        top: "32%",
    },
    content: {
        alignItems: "center",
        paddingHorizontal: 48,
    },
    logoBox: {
        width: 88,
        height: 88,
        borderRadius: 24,
        backgroundColor: colors.surfaceContainerHigh,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 32,
        ...shadows.neon("rgba(196,192,255,0.25)") as any,
    },
    brandName: {
        fontFamily: fonts.headline,
        fontSize: 36,
        color: colors.text,
        letterSpacing: -1.5,
        marginBottom: 12,
    },
    tagline: {
        fontFamily: fonts.body,
        fontSize: 16,
        color: colors.onSurfaceVariant,
        letterSpacing: -0.2,
        marginBottom: 48,
    },
    progressTrack: {
        width: 160,
        height: 3,
        borderRadius: 2,
        backgroundColor: colors.surfaceContainerHigh,
        overflow: "hidden",
    },
    progressFill: {
        height: "100%",
        borderRadius: 2,
        backgroundColor: colors.primary,
    },
    footer: {
        position: "absolute",
        bottom: 48,
        alignItems: "center",
    },
    footerText: {
        fontFamily: fonts.label,
        fontSize: 10,
        color: colors.outlineVariant,
        letterSpacing: 3,
    },
});
