import React from 'react';
import { View, Text, Animated } from 'react-native';
import useLoop from '../hooks/useLoop';
import { spin } from '../theme/animations';
import { loaderStyles as s } from '../styles/loaderStyles';

export default function Loader({ label = 'Loading...', fullscreen = false }) {
  const turn = useLoop((v) => spin(v));
  const rotate = turn.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={[s.wrap, fullscreen && s.full]}>
      <Animated.View style={[s.ring, { transform: [{ rotate }] }]} />
      <Text style={s.text}>{label}</Text>
    </View>
  );
}