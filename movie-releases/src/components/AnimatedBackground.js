import React from 'react';
import { View, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import useLoop from '../hooks/useLoop';
import { float } from '../theme/animations';
import { gradients } from '../theme/colors';
import { backgroundStyles as s } from '../styles/backgroundStyles';

export default function AnimatedBackground({ children }) {
  const a = useLoop((v) => float(v, { distance: 25, duration: 4200 }));
  const b = useLoop((v) => float(v, { distance: -35, duration: 5200 }));
  const c = useLoop((v) => float(v, { distance: 20, duration: 3600 }));

  return (
    <View style={s.container}>
      <LinearGradient colors={gradients.main} style={s.gradient} />
      <Animated.View style={[s.bubble, s.bubbleLarge, { transform: [{ translateY: a }] }]} />
      <Animated.View style={[s.bubble, s.bubbleMedium, { transform: [{ translateY: b }] }]} />
      <Animated.View style={[s.bubble, s.bubbleSmall, { transform: [{ translateY: c }] }]} />
      <View style={s.content}>{children}</View>
    </View>
  );
}