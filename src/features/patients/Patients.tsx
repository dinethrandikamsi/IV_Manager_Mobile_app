// Singlish: Doctor kotasa (Patients & PatientRecord) hadana team member ta placeholder stub eka
import React from 'react';
import { Text, View } from 'react-native';
import { s } from '../../components/ui';

export function Patients(_props: any) {
  return (
    <View style={s.card}>
      <Text style={s.heading}>Patients</Text>
      <Text style={s.body}>Doctor module placeholder (Assigned to Doctor team member).</Text>
    </View>
  );
}

export function PatientRecord(_props: any) {
  return (
    <View style={s.card}>
      <Text style={s.heading}>Patient record</Text>
      <Text style={s.body}>Patient record placeholder.</Text>
    </View>
  );
}
