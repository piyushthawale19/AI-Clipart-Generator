import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet } from "react-native";
import { colors } from "../theme/colors";

type Props = {
    children: React.ReactNode;
};

export const GradientBackground = ({ children }: Props): React.JSX.Element => {
    return (
        <LinearGradient
            colors={[colors.surfaceLowest, colors.surface, colors.surfaceContainerLow]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.container}
        >
            {children}
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
