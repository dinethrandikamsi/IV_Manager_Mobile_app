// ==========================================================================
// FILE    : src/navigation/Workspace.tsx (Temporary Stub ey'okugezesa Part 1)
// PURPOSE : Okukakasa nti roles zonna ziyingira era POST /api/auth/logout ekola
// ==========================================================================

import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Button, s } from '../components/ui';
import { request } from '../services/api';
import type { UserModel } from '../types/models';

interface WorkspaceProps {
  user: UserModel;
  onExit: () => void;
}

export default function Workspace({ user, onExit }: WorkspaceProps) {
  const [loggingOut, setLoggingOut] = useState(false);

  // Okusindika POST /api/auth/logout era n'okusangula session ku ssimu ne bwe wabaawo ensobi
  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await request('/auth/logout', 'POST');
    } catch {
      // Ne bwe wabaawo ensobi, fuluma otandike bupya
    } finally {
      setLoggingOut(false);
      onExit();
    }
  }

  return (
    <ScrollView style={s.page} contentContainerStyle={s.content}>
      <View style={s.hero}>
        <Text style={s.heroTitle}>IV Manager</Text>
        <Text style={s.heroMeta}>
          {user.name} ({user.role})
        </Text>
      </View>

      <View style={s.card}>
        <Text style={s.heading}>Session Active</Text>
        <Text style={s.body}>Email: {user.email}</Text>
        <Text style={s.body}>Role: {user.role}</Text>
        <Text style={s.body}>
          Ward: {user.ward?.name ?? (user.wardId ? `#${user.wardId}` : 'None')}
        </Text>
        <Button
          title={loggingOut ? 'Signing Out...' : 'Sign Out'}
          onPress={handleLogout}
          disabled={loggingOut}
        />
      </View>
    </ScrollView>
  );
}
