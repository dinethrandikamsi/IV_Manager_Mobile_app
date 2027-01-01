// ==========================================================================
// MODULE  : Main Application Root
// FILE    : App.tsx
// PURPOSE : Splash Screen -> Session Restore (/auth/me) -> LoginScreen / Workspace
// ==========================================================================

import React, { useCallback, useEffect, useState } from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Droplet } from 'lucide-react-native';
import { request, type HttpError } from './src/services/api';
import LoginScreen from './src/features/auth/LoginScreen';
import { s, THEME } from './src/components/ui';
import Workspace from './src/navigation/Workspace';
import type { UserModel } from './src/types/models';

export default function App() {
  const [user, setUser] = useState<UserModel | null>(null);
  const [restoring, setRestoring] = useState(true);
  const [splashDone, setSplashDone] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [working, setWorking] = useState(false);
  const [error, setError] = useState('');

  const exit = useCallback(() => {
    setUser(null);
    setPassword('');
    setError('');
  }, []);

  // තත්පර 1.5ක Splash Screen timer එක
  useEffect(() => {
    const t = setTimeout(() => setSplashDone(true), 1500);
    return () => clearTimeout(t);
  }, []);

  // Backend /auth/me හරහා පවතින session එක restore කරයි
  useEffect(() => {
    let alive = true;
    request<{ user: UserModel }>('/auth/me')
      .then((r) => {
        if (alive) setUser(r.user);
      })
      .catch((e) => {
        const err = e as HttpError;
        if (alive && err.status !== 401) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (alive) setRestoring(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  async function login() {
    if (working || !email.trim() || !password) {
      return;
    }
    setWorking(true);
    setError('');
    try {
      const { data } = await request<{ data: UserModel }>('/auth', 'POST', {
        email: email.trim(),
        password,
      });
      setPassword('');
      setUser(data);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setWorking(false);
    }
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={s.page}>
        <StatusBar barStyle="dark-content" />
        {!splashDone || restoring ? (
          <View style={styles.splash}>
            <View style={styles.logoBox}>
              <Droplet size={82} color={THEME.primary} strokeWidth={2} />
            </View>
            <Text style={styles.splashTitle}>
              IV Management{'\n'}System
            </Text>
          </View>
        ) : user ? (
          <Workspace user={user} onExit={exit} />
        ) : (
          <LoginScreen
            email={email}
            password={password}
            setEmail={setEmail}
            setPassword={setPassword}
            working={working}
            error={error}
            login={login}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: THEME.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoBox: {
    width: 118,
    height: 118,
    borderWidth: 1,
    borderColor: THEME.border,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 22,
  },
  splashTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#007C8F',
    textAlign: 'center',
    lineHeight: 35,
  },
});
