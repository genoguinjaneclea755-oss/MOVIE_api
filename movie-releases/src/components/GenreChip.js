import React from 'react';
import { View, Text } from 'react-native';
import { chipStyles as s } from '../styles/chipStyles';

export default function GenreChip({ label }) {
  return (
    <View style={s.chip}>
      <Text style={s.text}>{label}</Text>
    </View>
  );
}