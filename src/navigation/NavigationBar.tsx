
// MODULE  : Top Navigation Bar



import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Droplet, Menu, UserRound, X } from 'lucide-react-native';
import GlassSurface from '../components/GlassSurface';
import { Button, s, THEME } from '../components/ui';
import type { UserModel } from '../types/models';

const labels: Record<string, string> = {
  Users: 'Staff accounts',
  Coverage: 'Nurse coverage',
  Beds: 'Beds',
  Monitoring: 'IV monitoring',
};

const roleColors: Record<string, string> = {
  DOCTOR: '#0C7B89',
  NURSE: '#065C68',
  NURSE_IN_CHARGE: '#0F766E',
  ADMIN: '#334155',
};

interface NavigationBarProps {
  user: UserModel;
  pages: string[];
  current?: string;
  signingOut: boolean;
  onSelect: (page: string) => void;
  onLogout: () => void;
}

export default function NavigationBar({
  user,
  pages,
  current,
  signingOut,
  onSelect,
  onLogout,
}: NavigationBarProps) {
  const [panel, setPanel] = useState<'menu' | 'account' | null>(null);
  const close = () => setPanel(null);
  const menu = panel === 'menu';
  const roleLabel = user.role.replaceAll('_', ' ');
  const badgeColor = roleColors[user.role] ?? THEME.primaryDark;

  return (
    <>
      <View style={n.bar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open navigation menu"
          disabled={!pages.length}
          onPress={() => setPanel('menu')}
          style={n.icon}
        >
          <Menu size={22} color={THEME.primaryDark} />
        </Pressable>

        <View style={n.brandCenter}>
          <View style={n.logoBox}>
            <Droplet size={20} color={THEME.white} />
          </View>
          <View>
            <Text style={n.brandTitle}>IV Manager</Text>
            <View style={[n.roleBadge, { backgroundColor: badgeColor }]}>
              <Text style={n.roleBadgeText}>{roleLabel}</Text>
            </View>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open account menu"
          onPress={() => setPanel('account')}
          style={n.icon}
        >
          <UserRound size={20} color={THEME.primaryDark} />
        </Pressable>
      </View>

      <Modal
        visible={panel !== null}
        transparent
        animationType="fade"
        onRequestClose={close}
      >
        <View style={n.overlay}>
          <Pressable
            accessible={false}
            onPress={close}
            style={StyleSheet.absoluteFill}
          />
          <SafeAreaView
            pointerEvents="box-none"
            style={[n.safe, !menu && n.right]}
          >
            <GlassSurface style={[n.sheet, menu && n.drawer]}>
              <View style={n.titleRow}>
                <Text style={[s.heading, { flex: 1 }]}>
                  {menu ? 'Navigation' : 'Account'}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Close menu"
                  style={n.icon}
                  onPress={close}
                >
                  <X size={20} color={THEME.primaryDark} />
                </Pressable>
              </View>
              <ScrollView
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={n.items}
              >
                {menu ? (
                  pages.map((page) => (
                    <Pressable
                      key={page}
                      accessibilityRole="button"
                      accessibilityState={{ selected: current === page }}
                      style={[n.item, current === page && n.selected]}
                      onPress={() => {
                        close();
                        onSelect(page);
                      }}
                    >
                      <Text style={s.heading}>{labels[page] ?? page}</Text>
                    </Pressable>
                  ))
                ) : (
                  <>
                    <Text style={s.heading}>{user.name}</Text>
                    <Text style={s.body}>
                      {user.role.toLowerCase().replaceAll('_', ' ')}
                    </Text>
                    <Button
                      title={signingOut ? 'Signing out…' : 'Log out'}
                      disabled={signingOut}
                      onPress={() => {
                        close();
                        onLogout();
                      }}
                    />
                  </>
                )}
              </ScrollView>
            </GlassSurface>
          </SafeAreaView>
        </View>
      </Modal>
    </>
  );
}

const n = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: THEME.white,
    borderBottomWidth: 1,
    borderBottomColor: THEME.divider,
  },
  brandCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoBox: {
    backgroundColor: THEME.primaryDark,
    padding: 8,
    borderRadius: 10,
  },
  brandTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: THEME.textDark,
  },
  roleBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 7,
    paddingVertical: 1,
    borderRadius: 8,
    marginTop: 2,
  },
  roleBadgeText: {
    color: THEME.white,
    fontSize: 9,
    fontWeight: '700',
  },
  icon: {
    width: 42,
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#EEF6F8',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(10,40,37,0.34)',
  },
  safe: {
    flex: 1,
    padding: 12,
    alignItems: 'flex-start',
  },
  right: {
    alignItems: 'flex-end',
  },
  sheet: {
    width: '84%',
    maxWidth: 340,
    maxHeight: '100%',
    padding: 16,
    gap: 12,
  },
  drawer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  items: {
    gap: 10,
    paddingBottom: 8,
  },
  item: {
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: 12,
  },
  selected: {
    backgroundColor: '#D6F0F3',
  },
});
