import React from 'react';
import { View, Text, Pressable, Animated } from 'react-native';
import useLoop from '../hooks/useLoop';
import { pulse } from '../theme/animations';
import { errorStyles as s } from '../styles/errorStyles';

export default function ErrorView({ message, onRetry }) {
  const beat = useLoop((v) => pulse(v, { min: 1, max: 1.07, duration: 800 }), 1);

  return (
    <View style={s.wrap}>
      <Text style={s.emoji}>💔</Text>
      <Text style={s.title}>Oops, something broke</Text>
      <Text style={s.message}>{message || 'Please check your connection and API key.'}</Text>
      <Animated.View style={{ transform: [{ scale: beat }] }}>
        <Pressable style={s.button} onPress={onRetry}>
          <Text style={s.buttonText}>Try again</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}