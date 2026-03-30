import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";
import { colors, fonts, radii, shadows } from "../theme/colors";

type Props = {
    label: string;
    onPress: () => void;
    disabled?: boolean;
    loading?: boolean;
    variant?: "primary" | "secondary";
};

export const PrimaryButton = ({
    label,
    onPress,
    disabled = false,
    loading = false,
    variant = "primary",
}: Props): React.JSX.Element => {
    const isDisabled = disabled || loading;

    return (
        <Pressable
            onPress={onPress}
            disabled={isDisabled}
            style={({ pressed }) => [
                styles.button,
                variant === "secondary" ? styles.secondaryButton : styles.primaryButton,
                isDisabled && styles.disabled,
                pressed && !isDisabled && styles.pressed,
            ]}
        >
            {loading ? (
                <ActivityIndicator color={colors.text} />
            ) : (
                <Text style={[styles.label, variant === "primary" && styles.primaryLabel]}>
                    {label}
                </Text>
            )}
        </Pressable>
    );
};

const styles = StyleSheet.create({
    button: {
        minHeight: 52,
        borderRadius: radii.full,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
    },
    primaryButton: {
        backgroundColor: colors.primary,
        ...(shadows.neon("rgba(135,129,255,0.3)") as any),
    },
    secondaryButton: {
        backgroundColor: colors.surfaceContainerHigh,
    },
    disabled: {
        opacity: 0.45,
    },
    pressed: {
        transform: [{ scale: 0.96 }],
    },
    label: {
        fontFamily: fonts.label,
        color: colors.text,
        fontSize: 14,
        letterSpacing: 1,
    },
    primaryLabel: {
        color: colors.onPrimary,
    },
});
