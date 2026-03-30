import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useMemo, useState } from "react";
import {
    Alert,
    Image,
    Modal,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons } from "@expo/vector-icons";
import { BottomNavBar } from "../components/BottomNavBar";
import { downloadImage, shareImage } from "../services/actions";
import { colors, fonts, radii, shadows, spacing } from "../theme/colors";
import { GenerationItem } from "../types/api";
import { styleLabels } from "../types";
import { RootStackParamList } from "../types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "Results">;

export const ResultsScreen = ({ route, navigation }: Props): React.JSX.Element => {
    const { result, sourceUri } = route.params;
    const [selected, setSelected] = useState<GenerationItem | null>(null);

    const completed = useMemo(() => {
        return result.generations.filter((item) => item.status === "COMPLETED");
    }, [result.generations]);

    const runDownload = async (): Promise<void> => {
        if (!selected?.outputUrl) return;
        try {
            await downloadImage(selected.outputUrl);
            Alert.alert("Saved", "Image saved to your gallery.");
        } catch (error) {
            Alert.alert("Download failed", error instanceof Error ? error.message : "Try again.");
        }
    };

    const runShare = async (): Promise<void> => {
        if (!selected?.outputUrl) return;
        try {
            await shareImage(selected.outputUrl);
        } catch (error) {
            Alert.alert("Share failed", error instanceof Error ? error.message : "Try again.");
        }
    };

    // Split generations for asymmetric layout
    const featured = result.generations[0];
    const gridItems = result.generations.slice(1);

    return (
        <SafeAreaView style={styles.root}>
            {/* ═══ Header ═══ */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <MaterialIcons name="menu" size={22} color={colors.primary} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Clipify AI</Text>
                </View>
                <View style={styles.avatarRing}>
                    <Image
                        source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAS5XHQNU5nHjLuAqmgjvyWaD0nUI-8bQj1Vspc703vmkKQylZLgVo85bL-0Zvqa9VogaKXXquI3LIxmDDe50e9flZRl9cec5abPF4xQ67wWhshVJ8SqHlVytUkKCTEfcihXnWqDH6eAGJf53087mXD6-oJKH3e94dcyHzu7Uw-dCKLbAeJ6xghCSxb9yLe6odfGk7u0J6nNQ6rNod9zq9mDQ52r_IIKQGPfwZyTRm4i7xuvqrUphujImkPOshGiYat0J423VtlE-k" }}
                        style={styles.avatar}
                    />
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
                {/* ═══ Section Label ═══ */}
                <Text style={styles.sectionLabel}>RESULTS</Text>
                <Text style={styles.heroTitle}>Curated Styles</Text>

                {/* Accent underline */}
                <View style={styles.underline} />

                <Text style={styles.heroDesc}>
                    Our AI engine has synthesized your prompt into these unique artistic expressions. Select a style to refine your vision.
                </Text>

                {/* ═══ Featured Card (Asymmetric - large) ═══ */}
                {featured && (
                    <TouchableOpacity
                        style={styles.featuredCard}
                        onPress={() => setSelected(featured)}
                        activeOpacity={0.85}
                    >
                        {featured.outputUrl ? (
                            <Image source={{ uri: featured.outputUrl }} style={styles.featuredImage} resizeMode="cover" />
                        ) : (
                            <View style={[styles.featuredImage, styles.failedBg]}>
                                <Text style={styles.failedText}>Generation Failed</Text>
                            </View>
                        )}
                        <LinearGradient
                            colors={["transparent", "rgba(6,14,32,0.9)"]}
                            style={styles.featuredOverlay}
                        >
                            <Text style={styles.featuredBadge}>FEATURED</Text>
                            <View style={styles.featuredFooter}>
                                <Text style={styles.featuredTitle}>
                                    {styleLabels[featured.style]}
                                </Text>
                                <MaterialIcons name="open-in-new" size={18} color="rgba(218,226,253,0.6)" />
                            </View>
                        </LinearGradient>
                    </TouchableOpacity>
                )}

                {/* ═══ 2-Column Grid (Asymmetric pairs) ═══ */}
                <View style={styles.grid}>
                    {gridItems.map((item) => (
                        <TouchableOpacity
                            key={item.style}
                            style={styles.gridCard}
                            onPress={() => setSelected(item)}
                            activeOpacity={0.85}
                        >
                            {item.outputUrl ? (
                                <Image source={{ uri: item.outputUrl }} style={styles.gridImage} resizeMode="cover" />
                            ) : (
                                <View style={[styles.gridImage, styles.failedBg]}>
                                    <Text style={styles.failedText}>Failed</Text>
                                </View>
                            )}
                            <LinearGradient
                                colors={["transparent", "rgba(6,14,32,0.85)"]}
                                style={styles.gridOverlay}
                            >
                                <Text style={styles.gridCardTitle}>{styleLabels[item.style]}</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* ═══ Loading More Indicator ═══ */}
                <View style={styles.loadingMore}>
                    <View style={styles.dotsRow}>
                        <View style={[styles.dot, { backgroundColor: colors.primary }]} />
                        <View style={[styles.dot, { backgroundColor: colors.primaryContainer }]} />
                        <View style={[styles.dot, { backgroundColor: colors.outlineVariant }]} />
                    </View>
                    <Text style={styles.loadingText}>GENERATING MORE VARIATIONS...</Text>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* ═══ Bottom Nav ═══ */}
            <BottomNavBar
                activeTab="gallery"
                onTabPress={(tab) => {
                    if (tab === "create") navigation.popToTop();
                }}
            />

            {/* ═══ Image Preview Modal (Screenshot 4) ═══ */}
            <Modal
                visible={Boolean(selected)}
                animationType="fade"
                transparent
                onRequestClose={() => setSelected(null)}
            >
                <View style={styles.modalRoot}>
                    {/* Close button */}
                    <TouchableOpacity
                        style={styles.modalClose}
                        onPress={() => setSelected(null)}
                    >
                        <MaterialIcons name="close" size={22} color={colors.text} />
                    </TouchableOpacity>

                    {/* Image display */}
                    <View style={styles.modalImageWrap}>
                        <View style={styles.modalImageCard}>
                            {selected?.outputUrl ? (
                                <Image source={{ uri: selected.outputUrl }} style={styles.modalImage} resizeMode="contain" />
                            ) : (
                                <Text style={styles.modalNoPreview}>No preview available</Text>
                            )}
                            {/* Style tag */}
                            <View style={styles.modalStyleTag}>
                                <View style={styles.modalStyleDot} />
                                <Text style={styles.modalStyleText}>
                                    STYLE: {selected ? styleLabels[selected.style].toUpperCase() : ""} V4.2
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* Actions */}
                    <View style={styles.modalActions}>
                        <TouchableOpacity style={styles.modalActionBtn} onPress={runShare}>
                            <MaterialIcons name="share" size={20} color={colors.text} />
                            <Text style={styles.modalActionText}>Share</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={runDownload} activeOpacity={0.85}>
                            <LinearGradient
                                colors={[colors.primary, colors.primaryContainer]}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={styles.modalPrimaryBtn}
                            >
                                <MaterialIcons name="download" size={20} color="#FFF" />
                                <Text style={styles.modalPrimaryText}>Download</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: colors.background,
    },
    // ── Header ──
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
    avatarRing: {
        width: 36,
        height: 36,
        borderRadius: 18,
        overflow: "hidden",
        backgroundColor: colors.surfaceContainerHigh,
    },
    avatar: {
        width: "100%",
        height: "100%",
    },
    // ── Body ──
    body: {
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.lg,
    },
    sectionLabel: {
        fontFamily: fonts.label,
        fontSize: 10,
        color: colors.onSurfaceVariant,
        letterSpacing: 3,
        marginBottom: 4,
    },
    heroTitle: {
        fontFamily: fonts.headline,
        fontSize: 34,
        color: colors.text,
        letterSpacing: -1,
        marginBottom: 12,
    },
    underline: {
        width: 40,
        height: 3,
        borderRadius: 2,
        backgroundColor: colors.primaryContainer,
        marginBottom: 16,
    },
    heroDesc: {
        fontFamily: fonts.body,
        fontSize: 14,
        color: colors.onSurfaceVariant,
        lineHeight: 22,
        marginBottom: spacing.xl,
    },
    // ── Featured Card ──
    featuredCard: {
        width: "100%",
        height: 220,
        borderRadius: radii.xl,
        overflow: "hidden",
        backgroundColor: colors.surfaceContainerHigh,
        marginBottom: spacing.md,
        position: "relative",
    },
    featuredImage: {
        width: "100%",
        height: "100%",
    },
    featuredOverlay: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: "55%",
        justifyContent: "flex-end",
        padding: 20,
    },
    featuredBadge: {
        fontFamily: fonts.label,
        fontSize: 9,
        color: colors.onSurfaceVariant,
        letterSpacing: 2,
        marginBottom: 6,
    },
    featuredFooter: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    featuredTitle: {
        fontFamily: fonts.headline,
        fontSize: 22,
        color: colors.text,
    },
    // ── Grid ──
    grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 12,
        marginBottom: spacing.xl,
    },
    gridCard: {
        width: "48%",
        height: 160,
        borderRadius: radii.lg,
        overflow: "hidden",
        backgroundColor: colors.surfaceContainerHigh,
        position: "relative",
    },
    gridImage: {
        width: "100%",
        height: "100%",
    },
    gridOverlay: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: "50%",
        justifyContent: "flex-end",
        padding: 14,
    },
    gridCardTitle: {
        fontFamily: fonts.headline,
        fontSize: 16,
        color: colors.text,
    },
    failedBg: {
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(255,180,171,0.08)",
    },
    failedText: {
        fontFamily: fonts.body,
        fontSize: 12,
        color: colors.error,
    },
    // ── Loading More ──
    loadingMore: {
        alignItems: "center",
        paddingVertical: spacing.xl,
        gap: 12,
    },
    dotsRow: {
        flexDirection: "row",
        gap: 6,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    loadingText: {
        fontFamily: fonts.label,
        fontSize: 10,
        color: colors.onSurfaceVariant,
        letterSpacing: 2,
    },
    // ═══ Modal (Screenshot 4) ═══
    modalRoot: {
        flex: 1,
        backgroundColor: "rgba(6,14,32,0.96)",
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: spacing.lg,
    },
    modalClose: {
        position: "absolute",
        top: 56,
        right: 24,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.surfaceContainerHigh,
        alignItems: "center",
        justifyContent: "center",
        zIndex: 10,
    },
    modalImageWrap: {
        width: "100%",
        marginBottom: spacing.xl,
    },
    modalImageCard: {
        width: "100%",
        aspectRatio: 1,
        borderRadius: radii.lg,
        overflow: "hidden",
        backgroundColor: colors.surfaceContainerHigh,
        // Ambient Glow
        ...(shadows.neon("rgba(196,192,255,0.12)") as any),
    },
    modalImage: {
        width: "100%",
        height: "100%",
    },
    modalNoPreview: {
        textAlign: "center",
        marginTop: 120,
        fontFamily: fonts.body,
        color: colors.outlineVariant,
    },
    modalStyleTag: {
        position: "absolute",
        bottom: 16,
        left: 16,
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor: "rgba(23,31,51,0.8)",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: radii.full,
    },
    modalStyleDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: colors.secondary,
    },
    modalStyleText: {
        fontFamily: fonts.label,
        fontSize: 9,
        color: colors.text,
        letterSpacing: 1.5,
    },
    // ── Modal Actions ──
    modalActions: {
        flexDirection: "row",
        gap: 16,
        width: "100%",
    },
    modalActionBtn: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        paddingVertical: 16,
        backgroundColor: colors.surfaceContainerHigh,
        borderRadius: radii.lg,
    },
    modalActionText: {
        fontFamily: fonts.bodySemiBold,
        fontSize: 14,
        color: colors.text,
    },
    modalPrimaryBtn: {
        flex: 2,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: radii.lg,
    },
    modalPrimaryText: {
        fontFamily: fonts.bodyBold,
        fontSize: 15,
        color: "#FFF",
    },
});
