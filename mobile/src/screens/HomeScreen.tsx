import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useCallback, useState } from "react";
import {
    Alert,
    Image,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons } from "@expo/vector-icons";
import { AuthSheet } from "../components/AuthSheet";
import { BottomNavBar } from "../components/BottomNavBar";
import { useImagePicker } from "../hooks/useImagePicker";
import { useAuthStore } from "../store/authStore";
import { colors, fonts, radii, spacing } from "../theme/colors";
import { RootStackParamList } from "../types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export const HomeScreen = ({ navigation }: Props): React.JSX.Element => {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const [isDragOver, setIsDragOver] = useState(false);
    const { openCamera, openGallery } = useImagePicker();
    const { token, login, register, logout, user } = useAuthStore();

    const pickFromCamera = async (): Promise<void> => {
        const uri = await openCamera();
        if (uri) setSelectedImage(uri);
    };

    const pickFromGallery = async (): Promise<void> => {
        const uri = await openGallery();
        if (uri) setSelectedImage(uri);
    };

    const goGenerate = (): void => {
        if (!selectedImage) {
            Alert.alert("Image required", "Upload a photo first.");
            return;
        }
        if (!token) {
            Alert.alert("Sign in needed", "Please login before generating cliparts.");
            return;
        }
        navigation.navigate("Generation", { imageUri: selectedImage });
    };

    // Web drag-and-drop handlers
    const handleDragOver = useCallback((e: any) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(true);
    }, []);

    const handleDragLeave = useCallback((e: any) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
    }, []);

    const handleDrop = useCallback((e: any) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);

        if (Platform.OS === "web") {
            const files = e.dataTransfer?.files;
            if (files && files.length > 0) {
                const file = files[0];
                if (file.type.startsWith("image/")) {
                    const url = URL.createObjectURL(file);
                    setSelectedImage(url);
                } else {
                    Alert.alert("Invalid file", "Please drop an image file.");
                }
            }
        }
    }, []);

    // Web file input handler
    const handleWebFileSelect = useCallback(() => {
        if (Platform.OS !== "web") return;
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "image/*";
        input.onchange = (e: any) => {
            const file = e.target.files?.[0];
            if (file) {
                const url = URL.createObjectURL(file);
                setSelectedImage(url);
            }
        };
        input.click();
    }, []);

    const handleUploadPress = useCallback(() => {
        if (Platform.OS === "web") {
            handleWebFileSelect();
        } else {
            pickFromGallery();
        }
    }, [handleWebFileSelect, pickFromGallery]);

    return (
        <SafeAreaView style={styles.root}>
            {/* ═══ Glass Header Bar ═══ */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <TouchableOpacity
                        style={styles.menuBtn}
                        onPress={() => setMenuOpen(!menuOpen)}
                    >
                        <MaterialIcons name="menu" size={22} color={colors.primary} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Clipify AI</Text>
                </View>
                <View style={styles.avatarRing}>
                    <Image
                        source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuPQmEab0dD9kW-aGfgTlWrLHvh-kSpwwi7BQculLlC_O68oZnB8Cu1YSgeQjlKr9vv9GK60UNnsySLDU7DeiS4xg1fMj1kY6WTItchr8w20QTWFyBvAnN5wJgYycTzr_dJOsJtJ6LAIsRVeIURvF8tXTztqsFGXcKYJx4J1yDktkGc_gjaLCAKakF4Z88EWKTokiVhSn8j9XUnWPP-5ayWCaLMgNX3Ga2BDFs4tcOykxHU2mkP2FnV-ejz4udVtEYpcCR-bGAtQQ" }}
                        style={styles.avatar}
                    />
                </View>
            </View>

            {/* ═══ Slide-out Menu ═══ */}
            {menuOpen && (
                <View style={styles.sideMenu}>
                    <TouchableOpacity style={styles.sideMenuItem} onPress={() => setMenuOpen(false)}>
                        <MaterialIcons name="home" size={20} color={colors.primary} />
                        <Text style={styles.sideMenuText}>Home</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.sideMenuItem} onPress={() => setMenuOpen(false)}>
                        <MaterialIcons name="grid-view" size={20} color={colors.onSurfaceVariant} />
                        <Text style={styles.sideMenuText}>Gallery</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.sideMenuItem} onPress={() => setMenuOpen(false)}>
                        <MaterialIcons name="auto-awesome" size={20} color={colors.onSurfaceVariant} />
                        <Text style={styles.sideMenuText}>Styles</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.sideMenuItem} onPress={() => setMenuOpen(false)}>
                        <MaterialIcons name="settings" size={20} color={colors.onSurfaceVariant} />
                        <Text style={styles.sideMenuText}>Settings</Text>
                    </TouchableOpacity>
                    {token && (
                        <TouchableOpacity
                            style={[styles.sideMenuItem, { marginTop: 12 }]}
                            onPress={() => {
                                logout();
                                setMenuOpen(false);
                            }}
                        >
                            <MaterialIcons name="logout" size={20} color={colors.error} />
                            <Text style={[styles.sideMenuText, { color: colors.error }]}>Logout</Text>
                        </TouchableOpacity>
                    )}
                </View>
            )}

            <ScrollView
                contentContainerStyle={styles.body}
                showsVerticalScrollIndicator={false}
            >
                {/* ═══ Hero Section ═══ */}
                <View style={styles.heroSection}>
                    <Text style={styles.heroTitle}>Create Clipart</Text>
                    <Text style={styles.heroSubtitle}>
                        Transform your sketches or photos into{"\n"}premium vector-style clipart instantly.
                    </Text>
                </View>

                {/* ═══ Upload Box (with drag-and-drop on web) ═══ */}
                <TouchableOpacity
                    style={[
                        styles.uploadBox,
                        isDragOver && styles.uploadBoxDragOver,
                    ]}
                    onPress={handleUploadPress}
                    activeOpacity={0.7}
                    {...(Platform.OS === "web" ? {
                        onDragOver: handleDragOver,
                        onDragLeave: handleDragLeave,
                        onDrop: handleDrop,
                    } as any : {})}
                >
                    <View style={[styles.uploadIconWrap, isDragOver && styles.uploadIconScaled]}>
                        <MaterialIcons
                            name="cloud-upload"
                            size={32}
                            color={isDragOver ? colors.secondary : colors.primary}
                        />
                    </View>
                    <Text style={styles.uploadTitle}>
                        {isDragOver ? "Release to upload" : "Drop your image here"}
                    </Text>
                    <Text style={styles.uploadHint}>or click to browse your files</Text>
                </TouchableOpacity>

                {/* ═══ Quick Actions ═══ */}
                <View style={styles.quickActions}>
                    <TouchableOpacity style={styles.quickBtn} onPress={pickFromCamera} activeOpacity={0.7}>
                        <MaterialIcons name="photo-camera" size={18} color={colors.secondary} />
                        <Text style={styles.quickBtnText}>CAMERA</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.quickBtn} onPress={pickFromGallery} activeOpacity={0.7}>
                        <MaterialIcons name="grid-view" size={18} color={colors.primary} />
                        <Text style={styles.quickBtnText}>GALLERY</Text>
                    </TouchableOpacity>
                </View>

                {/* ═══ Preview Section ═══ */}
                <View style={styles.previewSection}>
                    <View style={styles.previewHeader}>
                        <Text style={styles.previewLabel}>Preview</Text>
                        <Text style={styles.previewBadge}>
                            {selectedImage ? "READY" : "EMPTY QUEUE"}
                        </Text>
                    </View>
                    <View style={styles.previewCard}>
                        {selectedImage ? (
                            <Image source={{ uri: selectedImage }} style={styles.previewImage} resizeMode="cover" />
                        ) : (
                            <View style={styles.emptyPreview}>
                                <MaterialIcons name="broken-image" size={40} color={colors.outlineVariant} />
                                <Text style={styles.emptyText}>No content uploaded</Text>
                            </View>
                        )}
                    </View>
                </View>

                {/* ═══ Generate CTA ═══ */}
                <TouchableOpacity
                    onPress={goGenerate}
                    disabled={!selectedImage || !token}
                    activeOpacity={0.85}
                >
                    <LinearGradient
                        colors={[colors.primary, colors.primaryContainer]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={[styles.generateBtn, (!selectedImage || !token) && { opacity: 0.4 }]}
                    >
                        <Text style={styles.generateBtnText}>GENERATE CLIPARTS</Text>
                        <MaterialIcons name="auto-awesome" size={20} color="#FFF" />
                    </LinearGradient>
                </TouchableOpacity>

                {/* ═══ Recent Generations ═══ */}
                <View style={styles.recentSection}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
                        <View style={styles.recentCard}>
                            <Image
                                source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmpLZ8CXxISb4HKZ1kMgsasCV13sQ8sxMkd2g6H3m6NtUYOSBLn-H3kELwNfs9m2wMxi_YW1z82BOCpPoTLWUcwPWsrLcErReKbu2GapgVFYrTnB3vFC5gY34w3hvCNYe8hEKqcOikbxmxJaDNsZ84qxH3Pi9jktGwj4QNCDMyroFUxgrC5AinqwT2p2ZIo68NzJxqKkbMR7RLtT4wUTRJqabjTEgqndjtkrGtPAgsjlXKdwuy9OwYt0Gbkiq5vweHXYz50v7kEOc" }}
                                style={styles.recentImage}
                            />
                            <LinearGradient colors={["transparent", "rgba(6,14,32,0.85)"]} style={styles.recentGradient}>
                                <Text style={styles.recentLabel}>RECENT:{"\n"}MINIMALIST CAT</Text>
                            </LinearGradient>
                        </View>
                        <View style={styles.recentCard}>
                            <Image
                                source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBa3PM2aWt6hAyPrCJc0B-GPpUQaSx8OQOJtgfljdfvQLsvlKeDRhdj-sSqjH2ZdimJRMsxdi5jZPk9GjDkOe_OXmJ2crmsliDY9aXL6_X-hIdwyXIgSuseJApwRABZJhXYSwymYRTZ3-8DncM3vWtStHTaZ9Nc37eYPXsLQDuTN9mvB-8Nm6uNptZ3CN2lPZa_YlWXp3MKxo0yhXawE0piUp7wxJik2wxZ39VEvxWEEe_hfmtN-Po18gkjs_Ravdbz0LjZV-bEDRg" }}
                                style={styles.recentImage}
                            />
                            <LinearGradient colors={["transparent", "rgba(6,14,32,0.85)"]} style={styles.recentGradient}>
                                <Text style={styles.recentLabel}>RECENT: TROPICAL{"\n"}LEAF</Text>
                            </LinearGradient>
                        </View>
                    </ScrollView>
                </View>

                {/* ═══ Auth Sheet ═══ */}
                {!token && (
                    <View style={styles.authWrap}>
                        <AuthSheet
                            onLogin={async (email, password) => {
                                try {
                                    await login(email, password);
                                } catch (error) {
                                    Alert.alert("Login failed", error instanceof Error ? error.message : "Try again");
                                }
                            }}
                            onRegister={async (name, email, password) => {
                                try {
                                    await register(name, email, password);
                                } catch (error) {
                                    Alert.alert("Registration failed", error instanceof Error ? error.message : "Try again");
                                }
                            }}
                        />
                    </View>
                )}

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* ═══ Bottom Nav ═══ */}
            <BottomNavBar activeTab="create" />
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
    menuBtn: {
        padding: 6,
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
    // ── Side Menu ──
    sideMenu: {
        position: "absolute",
        top: 56,
        left: 0,
        width: 220,
        backgroundColor: colors.surfaceContainerHigh,
        borderBottomRightRadius: radii.lg,
        paddingVertical: 16,
        paddingHorizontal: 20,
        zIndex: 100,
        gap: 4,
        shadowColor: "rgba(0,0,0,0.5)",
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 16,
        elevation: 20,
    },
    sideMenuItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
        paddingVertical: 14,
        borderRadius: radii.md,
        paddingHorizontal: 8,
    },
    sideMenuText: {
        fontFamily: fonts.bodySemiBold,
        fontSize: 14,
        color: colors.text,
    },
    // ── Body ──
    body: {
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.lg,
    },
    // ── Hero ──
    heroSection: {
        marginBottom: spacing.xl,
    },
    heroTitle: {
        fontFamily: fonts.headline,
        fontSize: 32,
        color: colors.text,
        letterSpacing: -1,
        marginBottom: 8,
    },
    heroSubtitle: {
        fontFamily: fonts.body,
        fontSize: 14,
        color: colors.onSurfaceVariant,
        lineHeight: 22,
    },
    // ── Upload Box ──
    uploadBox: {
        width: "100%",
        paddingVertical: 40,
        borderRadius: radii.lg,
        borderWidth: 1.5,
        borderStyle: "dashed",
        borderColor: "rgba(196,192,255,0.25)",
        backgroundColor: colors.surfaceLowest,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: spacing.lg,
    },
    uploadBoxDragOver: {
        backgroundColor: colors.surfaceContainerHigh,
        borderColor: colors.secondary,
    },
    uploadIconWrap: {
        marginBottom: 16,
    },
    uploadIconScaled: {
        transform: [{ scale: 1.1 }],
    },
    uploadTitle: {
        fontFamily: fonts.bodySemiBold,
        fontSize: 16,
        color: colors.text,
        marginBottom: 4,
    },
    uploadHint: {
        fontFamily: fonts.body,
        fontSize: 12,
        color: colors.onSurfaceVariant,
    },
    // ── Quick Actions ──
    quickActions: {
        flexDirection: "row",
        gap: 12,
        marginBottom: spacing.xl,
    },
    quickBtn: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        paddingVertical: 14,
        backgroundColor: colors.surfaceContainerHigh,
        borderRadius: radii.md,
    },
    quickBtnText: {
        fontFamily: fonts.label,
        fontSize: 12,
        color: colors.text,
        letterSpacing: 1,
    },
    // ── Preview ──
    previewSection: {
        marginBottom: spacing.xl,
    },
    previewHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    previewLabel: {
        fontFamily: fonts.bodySemiBold,
        fontSize: 16,
        color: colors.text,
    },
    previewBadge: {
        fontFamily: fonts.label,
        fontSize: 9,
        color: colors.onSurfaceVariant,
        letterSpacing: 2,
    },
    previewCard: {
        width: "100%",
        aspectRatio: 1.5,
        borderRadius: radii.lg,
        backgroundColor: colors.surfaceContainerHigh,
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
    },
    previewImage: {
        width: "100%",
        height: "100%",
    },
    emptyPreview: {
        alignItems: "center",
        gap: 12,
    },
    emptyText: {
        fontFamily: fonts.body,
        fontSize: 13,
        color: colors.outlineVariant,
    },
    // ── Generate CTA ──
    generateBtn: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        paddingVertical: 18,
        borderRadius: radii.full,
        marginBottom: spacing.xl,
        shadowColor: "rgba(135,129,255,0.35)",
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.8,
        shadowRadius: 24,
        elevation: 12,
    },
    generateBtnText: {
        fontFamily: fonts.label,
        fontSize: 14,
        color: "#FFF",
        letterSpacing: 2,
    },
    // ── Recent ──
    recentSection: {
        marginBottom: spacing.lg,
    },
    recentCard: {
        width: 130,
        height: 160,
        borderRadius: radii.xl,
        overflow: "hidden",
        backgroundColor: colors.surfaceContainerHigh,
    },
    recentImage: {
        width: "100%",
        height: "100%",
    },
    recentGradient: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: "50%",
        justifyContent: "flex-end",
        padding: 10,
    },
    recentLabel: {
        fontFamily: fonts.label,
        fontSize: 8,
        color: colors.text,
        letterSpacing: 1.5,
        textTransform: "uppercase",
    },
    authWrap: {
        marginTop: spacing.md,
    },
});
