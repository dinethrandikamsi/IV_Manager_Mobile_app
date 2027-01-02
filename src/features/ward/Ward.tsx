// Singlish: Ward / Beds screen eka hadana team member ta placeholder stub eka
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { s } from '../../components/ui';

export default function Ward({ user }: any) {
  return (
    <ScrollView contentContainerStyle={s.content}>
      <View style={s.card}>
        <Text style={s.heading}>Beds / Ward ({user?.role})</Text>
        <Text style={s.body}>Ward monitoring placeholder (Assigned to Nurse team member).</Text>
      </View>
    </ScrollView>
  );
}
