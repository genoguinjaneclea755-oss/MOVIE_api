import React from 'react';
import { View, Animated } from 'react-native';
import useLoop from '../hooks/useLoop';
import { pulse } from '../theme/animations';
import { skeletonStyles as s } from '../styles/skeletonStyles';

export default function Skeleton() {
  const opacity = useLoop((v) => pulse(v, { min: 0.4, max: 1, duration: 800 }), 0.5);

  return (
    <Animated.View style={[s.card, { opacity }]}>
      <View style={s.poster} />
      <View style={s.lines}>
        <View style={[s.line, s.lineWide]} />
        <View style={[s.line, s.lineMedium]} />
        <View style={[s.line, s.lineShort]} />
      </View>
    </Animated.View>
  );
}