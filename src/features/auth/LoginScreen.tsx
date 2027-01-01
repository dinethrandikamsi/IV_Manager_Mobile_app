// ==========================================================================
// FILE         : src/features/auth/LoginScreen.tsx
// ==========================================================================

import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Droplet, Eye, EyeOff, Lock, Mail } from 'lucide-react-native';
import { THEME } from '../../components/ui';

interface LoginScreenProps {
  email: string;
  password: string;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
  working: boolean;
  error: string;
  login: () => void;
}

export default function LoginScreen({
  email,
  password,
  setEmail,
  setPassword,
  working,
  error,
  login,
}: LoginScreenProps) {
  const passwordField = useRef<React.ComponentRef<typeof TextInput>>(null);
  const [visible, setVisible] = useState(false);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.loginContent}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        <View style={styles.loginLogo}>
          <Droplet size={58} color={THEME.primary} strokeWidth={2} />
        </View>

        <Text accessibilityRole="header" style={styles.loginTitle}>
          IV Management System
        </Text>
        <Text style={styles.subtitle}>Hospital Staff Login</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Email Address</Text>
          <View style={styles.inputRow}>
            <Mail size={20} color="#82989E" />
            <TextInput
              accessibilityLabel="Email address"
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#94A3A3"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="username"
              value={email}
              onChangeText={setEmail}
              returnKeyType="next"
              onSubmitEditing={() => passwordField.current?.focus()}
            />
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={styles.inputRow}>
            <Lock size={20} color="#82989E" />
            <TextInput
              ref={passwordField}
              accessibilityLabel="Password"
              style={[styles.input, styles.flex]}
              placeholder="Enter your password"
              placeholderTextColor="#94A3A3"
              secureTextEntry={!visible}
              autoComplete="current-password"
              autoCapitalize="none"
              autoCorrect={false}
              value={password}
              onChangeText={setPassword}
              returnKeyType="go"
              onSubmitEditing={login}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={visible ? 'Hide password' : 'Show password'}
              onPress={() => setVisible((v) => !v)}
              hitSlop={8}
            >
              {visible ? (
                <EyeOff size={20} color="#82989E" />
              ) : (
                <Eye size={20} color="#82989E" />
              )}
            </Pressable>
          </View>

          {!!error && (
            <Text accessibilityRole="alert" style={styles.errorText}>
              {error}
            </Text>
          )}

          <Pressable
            accessibilityRole="button"
            style={[
              styles.loginButton,
              (working || !email.trim() || !password) && styles.disabledButton,
            ]}
            disabled={working || !email.trim() || !password}
            onPress={login}
          >
            {working ? (
              <ActivityIndicator color={THEME.white} />
            ) : (
              <Text style={styles.loginButtonText}>Sign In</Text>
            )}
          </Pressable>
        </View>

        <Text style={styles.footer}>Authorized Hospital Staff Only</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.white },
  loginContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignSelf: 'center',
    width: '100%',
    maxWidth: 460,
    paddingHorizontal: 28,
    paddingVertical: 40,
  },
  loginLogo: { alignSelf: 'center', marginBottom: 18 },
  loginTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#007C8F',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#718787',
    textAlign: 'center',
    marginTop: 8,
  },
  form: { marginTop: 40 },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#294746',
    marginBottom: 8,
  },
  inputRow: {
    height: 54,
    borderWidth: 1,
    borderColor: THEME.border,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 20,
  },
  input: {
    height: '100%',
    paddingHorizontal: 10,
    color: '#173B3A',
    fontSize: 15,
  },
  flex: {
    flex: 1,
  },
  errorText: {
    color: THEME.criticalText,
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 14,
    fontWeight: '600',
  },
  loginButton: {
    height: 54,
    backgroundColor: THEME.primary,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
  },
  disabledButton: { opacity: 0.6 },
  loginButtonText: { color: THEME.white, fontSize: 16, fontWeight: 'bold' },
  footer: {
    textAlign: 'center',
    color: '#8AA09E',
    fontSize: 12,
    marginTop: 38,
  },
});