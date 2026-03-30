import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useEffect, useRef, useState } from "react";
import {
    Alert,
    Animated,
    Easing,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const useNative = Platform.OS !== "web";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons } from "@expo/vector-icons";
import { BottomNavBar } from "../components/BottomNavBar";
import { useGenerationStore } from "../store/generationStore";
import { colors, fonts, radii, spacing } from "../theme/colors";
import { RootStackParamList } from "../types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "Generation">;

const STYLE_CARDS = [
    { title: "Cartoon", subtitle: "", icon: "edit" as const, height: 140 },
    { title: "Anime", subtitle: "Expressive character lines", icon: "face" as const, height: 120 },
    { title: "Pixel", subtitle: "8-bit nostalgia", icon: "grid-on" as const, height: 110 },
    { title: "Flat", subtitle: "Minimalist geometry", icon: "layers" as const, height: 110 },
    { title: "Sketch", subtitle: "Hand-drawn graphite", icon: "gesture" as const, height: 120 },
];

export const GenerationScreen = ({ route, navigation }: Props): React.JSX.Element => {
    const { imageUri } = route.params;
    const { generate, loading } = useGenerationStore();
    const [hasStarted, setHasStarted] = useState(false);
    const [activeCardIndex, setActiveCardIndex] = useState(0);

    // Shimmer animation
    const shimmer = useRef(new Animated.Value(0.4)).current;
    // Progress bar for first card
    const progress = useRef(new Animated.Value(0)).current;
    // Percentage counter
    const [percent, setPercent] = useState(0);

    useEffect(() => {
        // Breathing shimmer
        Animated.loop(
            Animated.sequence([
                Animated.timing(shimmer, { toValue: 1, duration: 1000, useNativeDriver: useNative }),
                Animated.timing(shimmer, { toValue: 0.4, duration: 1000, useNativeDriver: useNative }),
            ])
        ).start();

        // Progress fill
        Animated.timing(progress, {
            toValue: 1,
            duration: 8000,
            easing: Easing.linear,
            useNativeDriver: false,
        }).start();

        // Percentage counter
        const interval = setInterval(() => {
            setPercent((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 1;
            });
        }, 80);

        // Cycle through active card
        const cardInterval = setInterval(() => {
            setActiveCardIndex((prev) => (prev + 1) % STYLE_CARDS.length);
        }, 2000);

        return () => {
            clearInterval(interval);
            clearInterval(cardInterval);
        };
    }, [shimmer, progress]);

    useEffect(() => {
        if (hasStarted) return;

        const run = async (): Promise<void> => {
            setHasStarted(true);
            try {
                const result = await generate(imageUri);
                navigation.replace("Results", { sourceUri: imageUri, result });
            } catch (error) {
                Alert.alert("Generation failed", error instanceof Error ? error.message : "Please retry.");
            }
        };

        run().catch(() => {});
    }, [generate, hasStarted, imageUri, navigation]);

    return (
        <SafeAreaView style={styles.root}>
            {/* ═══ Header ═══ */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <TouchableOpacity>
                        <MaterialIcons name="menu" size={22} color={colors.primary} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Clipify AI</Text>
                </View>
                <View style={styles.headerRight}>
                    <TouchableOpacity>
                        <MaterialIcons name="search" size={22} color={colors.onSurfaceVariant} />
                    </TouchableOpacity>
                    <View style={styles.avatarDot}>
                        <Text style={styles.avatarInitials}>JD</Text>
                    </View>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
                {/* ═══ Status Label ═══ */}
                <Text style={styles.statusLabel}>PROCESSING ENGINE ACTIVE</Text>

                {/* ═══ Hero Title ═══ */}
                <Text style={styles.heroTitle}>
                    Generating <Text style={styles.heroItalic}>styles...</Text>
                </Text>
                <Text style={styles.heroSubtitle}>
                    Our neural network is curating custom{"\n"}artistic filters for your media.
                </Text>

                {/* ═══ Style Cards Stack ═══ */}
                <View style={styles.cardStack}>
                    {STYLE_CARDS.map((card, index) => {
                        const isActive = index === activeCardIndex;
                        return (
                            <Animated.View
                                key={card.title}
                                style={[
                                    styles.styleCard,
                                    { minHeight: card.height },
                                    isActive && styles.styleCardActive,
                                ]}
                            >
                                {/* Rendering badge */}
                                {isActive && (
                                    <View style={styles.renderingBadge}>
                                        <View style={styles.renderingDot} />
                                        <Text style={styles.renderingText}>RENDERING</Text>
                                    </View>
                                )}

                                {/* Card label */}
                                <Text style={[styles.cardTitle, isActive && styles.cardTitleActive]}>
                                    {card.title}
                                </Text>

                                {card.subtitle ? (
                                    <Text style={styles.cardSubtitle}>{card.subtitle}</Text>
                                ) : null}

                                {/* Progress bar on first card */}
                                {isActive && index === activeCardIndex && (
                                    <View style={styles.cardProgress}>
                                        <Animated.View
                                            style={[
                                                styles.cardProgressFill,
                                                {
                                                    width: progress.interpolate({
                                                        inputRange: [0, 1],
                                                        outputRange: ["0%", "100%"],
                                                    }),
                                                },
                                            ]}
                                        />
                                    </View>
                                )}

                                {/* Icon */}
                                <View style={styles.cardIconWrap}>
                                    {!isActive && percent < 100 && (
                                        <View style={styles.percentBadge}>
                                            <Text style={styles.percentText}>{Math.min(percent, 100)}%</Text>
                                        </View>
                                    )}
                                    <MaterialIcons
                                        name={card.icon}
                                        size={20}
                                        color={isActive ? colors.primary : colors.outlineVariant}
                                    />
                                </View>
                            </Animated.View>
                        );
                    })}
                </View>

                {/* ═══ Neural Engine Info ═══ */}
                <View style={styles.engineInfo}>
                    <View style={styles.engineIconWrap}>
                        <MaterialIcons name="memory" size={28} color={colors.primary} />
                    </View>
                    <View style={styles.engineTextWrap}>
                        <Text style={styles.engineTitle}>Neural Engine v4.2</Text>
                        <Text style={styles.engineSub}>Allocating GPU resources for parallel rendering</Text>
                    </View>
                </View>

                {/* ═══ Action Buttons ═══ */}
                <View style={styles.actionRow}>
                    <TouchableOpacity
                        style={styles.cancelBtn}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.cancelText}>CANCEL</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.finalizeBtn}>
                        <LinearGradient
                            colors={[colors.primary, colors.primaryContainer]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.finalizeBtnInner}
                        >
                            <Text style={styles.finalizeText}>FINALIZE</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>

            <BottomNavBar activeTab="styles" />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: spacing.lg,
        paddingTop: 14,
        paddingBottom: 14,
        backgroundColor: "rgba(23,31,51,0.7)",
    },
    headerLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
    },
    headerTitle: {
        fontFamily: fonts.headline,
        fontSize: 18,
        color: colors.primary,
        letterSpacing: -0.5,
    },
    headerRight: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
    },
    avatarDot: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: colors.primaryContainer,
        alignItems: "center",
        justifyContent: "center",
    },
    avatarInitials: {
        fontFamily: fonts.label,
        fontSize: 11,
        color: "#FFF",
    },
    body: {
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.lg,
    },
    statusLabel: {
        fontFamily: fonts.label,
        fontSize: 10,
        color: colors.secondary,
        letterSpacing: 3,
        marginBottom: 8,
    },
    heroTitle: {
        fontFamily: fonts.headline,
        fontSize: 34,
        color: colors.text,
        letterSpacing: -1,
        marginBottom: 12,
    },
    heroItalic: {
        fontStyle: "italic",
    },
    heroSubtitle: {
        fontFamily: fonts.body,
        fontSize: 14,
        color: colors.onSurfaceVariant,
        lineHeight: 22,
        marginBottom: spacing.xl,
    },
    // ── Card Stack ──
    cardStack: {
        gap: 12,
        marginBottom: spacing.xl,
    },
    styleCard: {
        backgroundColor: colors.surfaceContainerHigh,
        borderRadius: radii.lg,
        paddingHorizontal: 20,
        paddingVertical: 20,
        position: "relative",
        overflow: "hidden",
    },
    styleCardActive: {
        backgroundColor: colors.surfaceContainerHighest,
    },
    renderingBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        marginBottom: 8,
    },
    renderingDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: colors.secondary,
    },
    renderingText: {
        fontFamily: fonts.label,
        fontSize: 9,
        color: colors.secondary,
        letterSpacing: 2,
    },
    cardTitle: {
        fontFamily: fonts.headline,
        fontSize: 22,
        color: colors.text,
        marginBottom: 4,
    },
    cardTitleActive: {
        fontSize: 26,
    },
    cardSubtitle: {
        fontFamily: fonts.body,
        fontSize: 12,
        color: colors.onSurfaceVariant,
    },
    cardProgress: {
        marginTop: 12,
        height: 4,
        borderRadius: 2,
        backgroundColor: colors.surfaceContainer,
        width: "60%",
        overflow: "hidden",
    },
    cardProgressFill: {
        height: "100%",
        borderRadius: 2,
        backgroundColor: colors.secondary,
    },
    cardIconWrap: {
        position: "absolute",
        right: 20,
        top: 20,
        alignItems: "center",
    },
    percentBadge: {
        backgroundColor: colors.surfaceBright,
        borderRadius: 10,
        paddingHorizontal: 8,
        paddingVertical: 3,
        marginBottom: 6,
    },
    percentText: {
        fontFamily: fonts.label,
        fontSize: 10,
        color: colors.text,
    },
    // ── Engine Info ──
    engineInfo: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
        backgroundColor: colors.surfaceContainer,
        borderRadius: radii.lg,
        padding: 16,
        marginBottom: spacing.lg,
    },
    engineIconWrap: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: colors.surfaceContainerHigh,
        alignItems: "center",
        justifyContent: "center",
    },
    engineTextWrap: {
        flex: 1,
    },
    engineTitle: {
        fontFamily: fonts.bodySemiBold,
        fontSize: 14,
        color: colors.text,
        marginBottom: 2,
    },
    engineSub: {
        fontFamily: fonts.body,
        fontSize: 11,
        color: colors.onSurfaceVariant,
    },
    // ── Action Buttons ──
    actionRow: {
        flexDirection: "row",
        gap: 12,
        marginBottom: spacing.lg,
    },
    cancelBtn: {
        flex: 1,
        paddingVertical: 16,
        backgroundColor: colors.surfaceContainerHigh,
        borderRadius: radii.full,
        alignItems: "center",
        justifyContent: "center",
    },
    cancelText: {
        fontFamily: fonts.label,
        fontSize: 12,
        color: colors.text,
        letterSpacing: 1.5,
    },
    finalizeBtn: {
        flex: 1,
    },
    finalizeBtnInner: {
        paddingVertical: 16,
        borderRadius: radii.full,
        alignItems: "center",
        justifyContent: "center",
    },
    finalizeText: {
        fontFamily: fonts.label,
        fontSize: 12,
        color: "#FFF",
        letterSpacing: 1.5,
    },
});
