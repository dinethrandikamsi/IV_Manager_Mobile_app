// Singlish: Admin portal (Users & Devices) temporary stub - Part 3 ekedi original code eka danawa
import React from 'react';
import { Text, View } from 'react-native';
import { s } from '../../components/ui';

export function Users(_props: any) {
  return (
    <View style={s.card}>
      <Text style={s.heading}>Staff accounts (Admin)</Text>
      <Text style={s.body}>Part 3 ekedi Users list saha AccountForm ekathu wenawa.</Text>
    </View>
  );
}

export function Devices(_props: any) {
  return (
    <View style={s.card}>
      <Text style={s.heading}>Devices (Admin)</Text>
      <Text style={s.body}>Part 3 ekedi Devices management ekathu wenawa.</Text>
    </View>
  );
}
