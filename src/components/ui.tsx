
// Shared UI Styles & Button

// PURPOSE : Hospital Teal  theme, card styles, සහ Button


import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

export const THEME = {
  primary: '#00879A',
  primaryDark: '#0C7B89',
  background: '#F8FAFC',
  white: '#FFFFFF',
  border: '#C6DEE4',
  divider: '#E2E8F0',
  textDark: '#17384D',
  textMuted: '#64748B',
  criticalBg: '#FFF1F2',
  criticalBorder: '#FCA5A5',
  criticalText: '#DC2626',
  normalBg: '#F0FAF5',
  normalBorder: '#BDEBD4',
  normalText: '#047857',
} as const;

export const s = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: THEME.background,
  },
  hero: {
    backgroundColor: THEME.primaryDark,
    borderRadius: 18,
    paddingHorizontal: 20,
    paddingVertical: 22,
    gap: 6,
  },
  heroTitle: {
    color: THEME.white,
    fontSize: 28,
    fontWeight: '700',
  },
  heroMeta: {
    color: '#D6F3F5',
    fontSize: 14,
  },
  content: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    padding: 16,
    gap: 14,
    paddingBottom: 36,
  },
  card: {
    backgroundColor: THEME.white,
    padding: 16,
    borderRadius: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    flexWrap: 'wrap',
  },
  brand: {
    color: THEME.primaryDark,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: THEME.textDark,
  },
  heading: {
    fontSize: 18,
    fontWeight: '700',
    color: THEME.textDark,
  },
  body: {
    fontSize: 15,
    color: '#475569',
  },
  error: {
    fontSize: 14,
    color: THEME.criticalText,
    fontWeight: '600',
  },
  input: {
    borderColor: THEME.border,
    borderWidth: 1,
    padding: 13,
    borderRadius: 12,
    backgroundColor: THEME.white,
    fontSize: 15,
    color: THEME.textDark,
  },
  button: {
    minHeight: 48,
    justifyContent: 'center',
    backgroundColor: THEME.primary,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: THEME.white,
    fontWeight: '700',
    fontSize: 15,
  },
});

interface ButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}

export function Button({ title, onPress, disabled }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        s.button,
        { opacity: pressed || disabled ? 0.6 : 1 },
      ]}
    >
      <Text style={s.buttonText}>{title}</Text>
    </Pressable>
  );
}
