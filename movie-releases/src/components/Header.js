import React from 'react';
import { View, Text, Animated } from 'react-native';
import useEntrance from '../hooks/useEntrance';
import useLoop from '../hooks/useLoop';
import { pulse } from '../theme/animations';
import { headerStyles as s } from '../styles/headerStyles';

export default function Header() {
  const enter = useEntrance(0);
  const beat = useLoop((v) => pulse(v, { min: 1, max: 1.12, duration: 900 }), 1);
  const blink = useLoop((v) => pulse(v, { min: 0.3, max: 1, duration: 700 }), 1);

  return (
    <Animated.View style={[s.wrap, enter]}>
      <View style={s.topRow}>
        <Animated.View style={[s.badge, { transform: [{ scale: beat }] }]}>
          <Text style={s.badgeIcon}>🎬</Text>
        </Animated.View>
        <View style={s.livePill}>
          <Animated.View style={[s.liveDot, { opacity: blink }]} />
          <Text style={s.liveText}>LIVE</Text>
        </View>
      </View>
      <Text style={s.title}>New Releases</Text>
      <Text style={s.subtitle}>Fresh from the cinema, just for you</Text>
    </Animated.View>
  );
}