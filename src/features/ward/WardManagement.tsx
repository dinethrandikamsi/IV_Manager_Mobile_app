// Singlish: Admissions, Coverage, Monitoring screens hadana team member ta placeholder stubs
import React from 'react';
import { Text, View } from 'react-native';
import { s } from '../../components/ui';

export function Admissions(_props: any) {
  return (
    <View style={s.card}>
      <Text style={s.heading}>Admissions</Text>
      <Text style={s.body}>Admissions placeholder.</Text>
    </View>
  );
}

export function Coverage(_props: any) {
  return (
    <View style={s.card}>
      <Text style={s.heading}>Nurse coverage</Text>
      <Text style={s.body}>Coverage placeholder.</Text>
    </View>
  );
}

export function Monitoring(_props: any) {
  return (
    <View style={s.card}>
      <Text style={s.heading}>IV monitoring</Text>
      <Text style={s.body}>Monitoring placeholder.</Text>
    </View>
  );
}
