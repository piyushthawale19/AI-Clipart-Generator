import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";

type Props = {
    title?: string;
    mediaRatio?: number;
    lines?: number;
};

export const SkeletonCard = ({ title = "Generating", mediaRatio = 1, lines = 2 }: Props): React.JSX.Element => {
    const pulse = useRef(new Animated.Value(0.4)).current;

    useEffect(() => {
        const animation = Animated.loop(
            Animated.sequence([
                Animated.timing(pulse, { toValue: 0.8, duration: 800, useNativeDriver: true }),
                Animated.timing(pulse, { toValue: 0.4, duration: 800, useNativeDriver: true })
            ])
        );

        animation.start();
        return () => animation.stop();
    }, [pulse]);

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.title}>{title}</Text>
                <Animated.View style={[styles.dot, { opacity: pulse }]} />
            </View>
            <Animated.View style={[styles.media, { aspectRatio: mediaRatio, opacity: pulse }]} />
            <View style={styles.linesContainer}>
                {Array.from({ length: lines }).map((_, index) => (
                    <Animated.View 
                        key={index} 
                        style={[
                            styles.line, 
                            { width: index === 0 ? "75%" : "50%", opacity: pulse }
                        ]} 
                    />
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        width: "48%",
        backgroundColor: "#1E293B",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "rgba(70, 69, 85, 0.15)",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 5,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    title: {
        fontSize: 10,
        fontWeight: "800",
        color: colors.primary,
        letterSpacing: 2,
        textTransform: "uppercase",
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.primary,
    },
    media: {
        width: "100%",
        borderRadius: 12,
        backgroundColor: colors.surfaceContainerHigh,
        marginBottom: 12,
    },
    linesContainer: {
        gap: 8,
    },
    line: {
        height: 12,
        borderRadius: 6,
        backgroundColor: colors.surfaceContainerHigh,
    }
});
