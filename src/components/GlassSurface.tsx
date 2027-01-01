
//  Surface Container

// PURPOSE : Android clean white surface wrapper

import React from 'react';
import {
  Platform,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { requireNativeView, requireOptionalNativeModule } from 'expo';

const glassModule =
  Platform.OS === 'ios'
    ? (requireOptionalNativeModule('ExpoGlassEffect') as {
        isLiquidGlassAvailable?: boolean;
        isGlassEffectAPIAvailable?: boolean;
      } | null)
    : null;

const NativeGlass =
  glassModule?.isLiquidGlassAvailable && glassModule.isGlassEffectAPIAvailable
    ? (requireNativeView('ExpoGlassEffect', 'GlassView') as React.ComponentType<any>)
    : null;

interface GlassSurfaceProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export default function GlassSurface({ children, style }: GlassSurfaceProps) {
  if (NativeGlass) {
    return (
      <NativeGlass
        glassEffectStyle="regular"
        colorScheme="light"
        borderRadius={20}
        style={[styles.surface, style]}
      >
        {children}
      </NativeGlass>
    );
  }
  return <View style={[styles.surface, styles.tint, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  surface: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#C6DEE4',
    overflow: 'hidden',
  },
  tint: {
    backgroundColor: 'rgba(255,255,255,0.96)',
  },
});
