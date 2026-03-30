import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { GenerationItem } from "../types/api";
import { styleLabels } from "../types";
import { colors } from "../theme/colors";

type Props = {
    item: GenerationItem;
    onPress: () => void;
};

export const StyleResultCard = ({ item, onPress }: Props): React.JSX.Element => {
    return (
        <Pressable style={styles.card} onPress={onPress}>
            <View style={styles.imageContainer}>
                {item.outputUrl ? (
                    <Image source={{ uri: item.outputUrl }} style={styles.image} resizeMode="cover" />
                ) : (
                    <View style={[styles.image, styles.failed]}>
                        <Text style={styles.failedText}>Failed</Text>
                    </View>
                )}
                
                {/* Badge Overlay */}
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>{styleLabels[item.style] || item.style}</Text>
                </View>
            </View>
            
            <View style={styles.content}>
                <Text style={styles.title}>{styleLabels[item.style] || item.style} Art</Text>
                <Text style={styles.subtitle}>Recent Generation</Text>
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    card: {
        width: "48%",
        backgroundColor: colors.surfaceContainerLow,
        borderRadius: 16,
        overflow: "hidden",
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "rgba(70, 69, 85, 0.15)",
        shadowColor: "rgba(196,192,255,0.05)",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.8,
        shadowRadius: 20,
        elevation: 6,
    },
    imageContainer: {
        width: "100%",
        aspectRatio: 1,
        position: "relative",
    },
    image: {
        width: "100%",
        height: "100%",
    },
    failed: {
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(255, 180, 171, 0.1)", // using light error color with opacity
    },
    failedText: {
        color: colors.danger,
        fontWeight: "700",
        fontSize: 12,
    },
    badge: {
        position: "absolute",
        top: 10,
        right: 10,
        backgroundColor: "rgba(49, 57, 77, 0.6)", // surface-bright with opacity
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 0.5,
        borderColor: "rgba(255, 255, 255, 0.1)"
    },
    badgeText: {
        color: colors.primary,
        fontSize: 8,
        fontWeight: "800",
        textTransform: "uppercase",
        letterSpacing: 1,
    },
    content: {
        padding: 12,
    },
    title: {
        color: colors.text,
        fontSize: 14,
        fontWeight: "700",
        marginBottom: 4,
    },
    subtitle: {
        color: colors.subtleText,
        fontSize: 10,
    }
});
