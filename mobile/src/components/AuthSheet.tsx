import React, { useMemo, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { PrimaryButton } from "./PrimaryButton";
import { colors, fonts, radii, spacing } from "../theme/colors";

type Props = {
    onLogin: (email: string, password: string) => Promise<void>;
    onRegister: (name: string, email: string, password: string) => Promise<void>;
};

export const AuthSheet = ({ onLogin, onRegister }: Props): React.JSX.Element => {
    const [mode, setMode] = useState<"login" | "register">("login");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const disabled = useMemo(() => {
        if (!email.includes("@") || password.length < 8) return true;
        if (mode === "register" && name.trim().length < 2) return true;
        return false;
    }, [email, password, name, mode]);

    const submit = async (): Promise<void> => {
        setLoading(true);
        try {
            if (mode === "login") {
                await onLogin(email.trim().toLowerCase(), password);
            } else {
                await onRegister(name.trim(), email.trim().toLowerCase(), password);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                {mode === "login" ? "Welcome back" : "Create account"}
            </Text>
            <Text style={styles.subtitle}>
                {mode === "login"
                    ? "Sign in to start generating cliparts"
                    : "Create a free account to get started"}
            </Text>

            {mode === "register" && (
                <TextInput
                    placeholder="Full Name"
                    placeholderTextColor={colors.outlineVariant}
                    style={styles.input}
                    value={name}
                    onChangeText={setName}
                    autoComplete="name"
                />
            )}

            <TextInput
                placeholder="Email address"
                placeholderTextColor={colors.outlineVariant}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
            />

            <TextInput
                placeholder="Password (8 characters minimum)"
                placeholderTextColor={colors.outlineVariant}
                secureTextEntry
                autoComplete="password"
                style={styles.input}
                value={password}
                onChangeText={setPassword}
            />

            <PrimaryButton
                label={mode === "login" ? "Sign In" : "Create Account"}
                onPress={submit}
                loading={loading}
                disabled={disabled}
            />

            <PrimaryButton
                label={mode === "login" ? "Need an account? Register" : "Already have an account? Login"}
                onPress={() => setMode(mode === "login" ? "register" : "login")}
                variant="secondary"
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: spacing.md,
        backgroundColor: colors.surfaceContainerHigh,
        borderRadius: radii.xl,
        padding: spacing.lg,
        gap: 12,
    },
    title: {
        fontFamily: fonts.headline,
        color: colors.text,
        fontSize: 22,
        marginBottom: 2,
    },
    subtitle: {
        fontFamily: fonts.body,
        color: colors.onSurfaceVariant,
        fontSize: 13,
        marginBottom: 8,
    },
    input: {
        fontFamily: fonts.body,
        backgroundColor: colors.surfaceLowest,
        borderRadius: radii.md,
        color: colors.text,
        paddingHorizontal: 14,
        paddingVertical: 14,
        fontSize: 15,
    },
});
