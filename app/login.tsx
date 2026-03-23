// login.tsx - Premium Login Screen

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Redirect } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../src/context/AuthContext';
import { Colors, Radius, Shadows, Spacing, Typography } from '../src/styles/theme';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoggedIn } = useAuth();

  if (isLoggedIn) {
    return <Redirect href="/(tabs)" />;
  }

  const handleLogin = () => {
    if (!login(username, password)) {
      Alert.alert('Access Denied', 'Please use the credentials: admin / password');
    }
  };

  const handleDemoFill = () => {
    setUsername('admin');
    setPassword('password');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <LinearGradient
        colors={[Colors.primary, '#002E2E']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
        <View style={styles.card}>
          <View style={styles.logoCircle}>
            <Ionicons name="flash" size={32} color={Colors.surface} />
          </View>

          <Text style={styles.title}>Unagi Store</Text>
          <Text style={styles.subtitle}>Sign in to your premium account</Text>

          <View style={styles.inputContainer}>
            <Ionicons name="person-outline" size={20} color={Colors.textTertiary} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Username"
              placeholderTextColor={Colors.textTertiary}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={20} color={Colors.textTertiary} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor={Colors.textTertiary}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <TouchableOpacity style={styles.button} onPress={handleLogin} activeOpacity={0.9}>
            <Text style={styles.buttonText}>Login</Text>
            <Ionicons name="arrow-forward" size={20} color={Colors.surface} />
          </TouchableOpacity>

          <TouchableOpacity onPress={handleDemoFill} style={styles.demoButton}>
            <Text style={styles.demoText}>Use Demo Credentials</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footerText}>Secure Login Portal v1.0</Text>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  card: {
    backgroundColor: Colors.surface,
    padding: Spacing.xl,
    borderRadius: Radius.xl,
    alignItems: 'center',
    ...Shadows.lg,
    elevation: 10,
  },
  logoCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
    ...Shadows.md,
  },
  title: {
    ...Typography.h1,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    color: Colors.textTertiary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
    fontSize: 14,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    width: '100%',
    height: 52,
  },
  inputIcon: {
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    height: '100%',
    color: Colors.text,
    fontSize: 16,
  },
  button: {
    width: '100%',
    height: 54,
    backgroundColor: Colors.primary,
    borderRadius: Radius.round,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.md,
    ...Shadows.md,
  },
  buttonText: {
    color: Colors.surface,
    fontWeight: '700',
    fontSize: 16,
    marginRight: Spacing.xs,
  },
  demoButton: {
    marginTop: Spacing.xl,
    padding: Spacing.xs,
  },
  demoText: {
    color: Colors.accent,
    fontSize: 14,
    fontWeight: '600',
  },
  footerText: {
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center',
    marginTop: Spacing.xxl * 2,
    fontSize: 12,
  }
});
