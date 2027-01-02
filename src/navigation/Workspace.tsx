// ==========================================================================
// FILE         : src/navigation/Workspace.tsx
// ==========================================================================

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  BackHandler,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from 'react-native';
import NavigationBar from './NavigationBar';
import { Users, Devices } from '../features/admin/Admin';
import { Patients, PatientRecord } from '../features/patients/Patients';
import {
  Admissions,
  Coverage,
  Monitoring,
} from '../features/ward/WardManagement';
import { request, type HttpError } from '../services/api';
import { Button, s } from '../components/ui';
import { nursing } from '../components/Forms';
import Ward from '../features/ward/Ward';
import type { SaveHandler, UserModel } from '../types/models';

const menus: Record<string, string[]> = {
  ADMIN: ['Users', 'Devices', 'Beds'],
  DOCTOR: ['Beds', 'Patients'],
  NURSE_IN_CHARGE: ['Beds', 'Patients', 'Admissions', 'Coverage', 'Monitoring'],
  NURSE: ['Beds'],
};

type PageEntry = [React.ComponentType<any>, Record<string, string>];

const pages: Record<string, PageEntry> = {
  Users: [Users, { users: '/users', wards: '/wards' }],
  Devices: [Devices, { beds: '/beds', devices: '/devices' }],
  Patients: [Patients, { patients: '/patients' }],
  Record: [
    PatientRecord,
    { prescriptions: '/prescriptions', products: '/products' },
  ],
  Admissions: [
    Admissions,
    {
      beds: '/beds',
      assignments: '/bed-assignments',
      patients: '/patients?availableForBed=true',
    },
  ],
  Coverage: [
    Coverage,
    { assignments: '/bed-assignments', nurses: '/bed-assignments/nurses' },
  ],
  Monitoring: [
    Monitoring,
    { sessions: '/iv-sessions/active', prescriptions: '/prescriptions' },
  ],
};

interface TaskScreenProps {
  page: string;
  patientId: number | null;
  user: UserModel;
  onExit: () => void;
  openPatient: (id: number) => void;
  back: () => void;
}

function TaskScreen({
  page,
  patientId,
  user,
  onExit,
  openPatient,
  back,
}: TaskScreenProps) {
  const [Component, paths] = pages[page];
  const [data, setData] = useState<Record<string, any> | null>(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const version = useRef(0);

  const load = useCallback(async () => {
    const current = ++version.current;
    setLoading(true);
    try {
      const routes: Record<string, string> = patientId
        ? { ...paths, patient: '/patients/' + patientId }
        : paths;

      const entries = await Promise.all(
        Object.entries(routes).map(async ([key, path]) => [
          key,
          (await request<{ data: unknown }>(path)).data,
        ]),
      );

      if (version.current === current) {
        setData(Object.fromEntries(entries));
        setError('');
      }
    } catch (e) {
      const err = e as HttpError;
      if (version.current !== current) return;
      if (err.status === 401) {
        onExit();
      } else {
        setError(err.message);
      }
    } finally {
      if (version.current === current) {
        setLoading(false);
      }
    }
  }, [paths, patientId, onExit]);

  useEffect(() => {
    load();
    const timer = page === 'Monitoring' ? setInterval(load, 15000) : null;
    return () => {
      version.current++;
      if (timer) clearInterval(timer);
    };
  }, [load, page]);

  const save: SaveHandler = async (path, method = 'POST', body) => {
    if (pending.current) return false;
    pending.current = true;
    setBusy(true);
    setMessage('');
    try {
      const result = await request<{ data?: { deliveredPercentage?: number } }>(
        path,
        method,
        body,
      );
      const delivered = result?.data?.deliveredPercentage;
      setMessage(
        path.endsWith('/end')
          ? typeof delivered === 'number' && Number.isFinite(delivered)
            ? `Session ended · ${delivered.toFixed(1)}% delivered`
            : 'Session ended · Delivery estimate unavailable'
          : 'Saved',
      );
      await load();
      return true;
    } catch (e) {
      const err = e as HttpError;
      if (err.status === 401) {
        onExit();
      } else {
        Alert.alert('Could not save', err.message);
        if (err.status === 409 || err.status === 404) {
          await load();
        }
      }
      return false;
    } finally {
      pending.current = false;
      setBusy(false);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={s.content}
      keyboardShouldPersistTaps="handled"
      refreshControl={
        <RefreshControl refreshing={loading && !!data} onRefresh={load} />
      }
    >
      {patientId !== null && <Button title="Back" onPress={back} />}
      <Text style={s.title}>{page === 'Record' ? 'Patient record' : page}</Text>
      {!!message && (
        <Text accessibilityLiveRegion="polite" style={s.brand}>
          {message}
        </Text>
      )}
      {!!error && (
        <View style={s.card}>
          <Text style={s.error}>{error}</Text>
          <Button title="Retry" onPress={load} />
        </View>
      )}
      {!data && loading && <ActivityIndicator />}
      {data && (
        <Component
          data={data}
          user={user}
          busy={busy}
          save={save}
          openPatient={openPatient}
        />
      )}
    </ScrollView>
  );
}

interface WorkspaceProps {
  user: UserModel;
  onExit: () => void;
}

export default function Workspace({ user, onExit }: WorkspaceProps) {
  const tabs = menus[user.role] ?? [];
  const [page, go] = useState<string>(tabs[0] ?? 'Beds');
  const [patient, setPatient] = useState<number | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const closeRecord = useCallback(() => setPatient(null), []);

  useEffect(() => {
    if (!patient) return;
    const handler = BackHandler.addEventListener('hardwareBackPress', () => {
      closeRecord();
      return true;
    });
    return () => handler.remove();
  }, [patient, closeRecord]);

  async function logout() {
    setSigningOut(true);
    try {
      await request('/auth/logout', 'POST');
      onExit();
    } catch (e) {
      const err = e as HttpError;
      if (err.status === 401) {
        onExit();
      } else {
        Alert.alert('Sign out failed', err.message);
      }
    } finally {
      setSigningOut(false);
    }
  }

  const allowed = tabs.length > 0 && (!nursing(user.role) || !!user.wardId);

  return (
    <View style={s.page}>
      <NavigationBar
        user={user}
        pages={allowed ? tabs : []}
        current={page}
        signingOut={signingOut}
        onSelect={(next) => {
          setPatient(null);
          go(next);
        }}
        onLogout={logout}
      />
      {allowed ? (
        page === 'Beds' && !patient ? (
          <Ward user={user} onExit={onExit} openPatient={setPatient} />
        ) : (
          <TaskScreen
            key={patient ? `record-${patient}` : page}
            page={patient ? 'Record' : page}
            patientId={patient}
            user={user}
            onExit={onExit}
            openPatient={setPatient}
            back={closeRecord}
          />
        )
      ) : (
        <Text style={[s.body, { padding: 20 }]}>
          {nursing(user.role)
            ? 'Ask an administrator to assign your account to a ward.'
            : 'This account has no staff workspace.'}
        </Text>
      )}
    </View>
  );
}
