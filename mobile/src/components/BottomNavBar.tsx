import React from "react";
import { Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { colors, fonts, shadows } from "../theme/colors";

type NavTab = "create" | "gallery" | "styles" | "profile";

type Props = {
    activeTab: NavTab;
    onTabPress?: (tab: NavTab) => void;
};

const TABS: { key: NavTab; icon: keyof typeof MaterialIcons.glyphMap; label: string }[] = [
    { key: "create", icon: "add", label: "CREATE" },
    { key: "gallery", icon: "grid-view", label: "GALLERY" },
    { key: "styles", icon: "auto-awesome", label: "STYLES" },
    { key: "profile", icon: "person", label: "PROFILE" },
];

export const BottomNavBar = ({ activeTab, onTabPress }: Props): React.JSX.Element => {
    return (
        <View style={styles.container}>
            <View style={styles.navBar}>
                {TABS.map((tab) => {
                    const isActive = tab.key === activeTab;
                    return (
                        <TouchableOpacity
                            key={tab.key}
                            style={styles.tabItem}
                            onPress={() => onTabPress?.(tab.key)}
                            activeOpacity={0.7}
                        >
                            {isActive ? (
                                <LinearGradient
                                    colors={[colors.primary, colors.primaryContainer]}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={styles.activeIcon}
                                >
                                    <MaterialIcons name={tab.icon} size={22} color="#FFF" />
                                </LinearGradient>
                            ) : (
                                <MaterialIcons name={tab.icon} size={22} color="rgba(218,226,253,0.4)" />
                            )}
                            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                                {tab.label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        paddingBottom: 12,
        paddingHorizontal: 16,
        backgroundColor: "transparent",
        pointerEvents: "box-none" as const,
    },
    navBar: {
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        backgroundColor: "rgba(23,31,51,0.85)",
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 8,
    },
    tabItem: {
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 6,
        paddingHorizontal: 12,
        gap: 4,
    },
    activeIcon: {
        width: 42,
        height: 42,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
        ...shadows.neon(colors.primaryContainer),
    },
    tabLabel: {
        fontFamily: fonts.label,
        fontSize: 9,
        letterSpacing: 1.5,
        color: "rgba(218,226,253,0.35)",
        marginTop: 2,
    },
    tabLabelActive: {
        color: colors.primary,
    },
});
