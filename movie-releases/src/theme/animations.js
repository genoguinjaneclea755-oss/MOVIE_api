import { Animated, Easing } from 'react-native';

export const fadeSlideIn = (value, { delay = 0, duration = 600 } = {}) =>
  Animated.timing(value, {
    toValue: 1,
    duration,
    delay,
    easing: Easing.out(Easing.cubic),
    useNativeDriver: true,
  });

export const pulse = (value, { min = 0.95, max = 1.05, duration = 900 } = {}) =>
  Animated.loop(
    Animated.sequence([
      Animated.timing(value, {
        toValue: max,
        duration,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }),
      Animated.timing(value, {
        toValue: min,
        duration,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }),
    ])
  );

export const float = (value, { distance = 30, duration = 4000 } = {}) =>
  Animated.loop(
    Animated.sequence([
      Animated.timing(value, {
        toValue: distance,
        duration,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(value, {
        toValue: 0,
        duration,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: true,
      }),
    ])
  );

export const spin = (value, duration = 1200) =>
  Animated.loop(
    Animated.timing(value, {
      toValue: 1,
      duration,
      easing: Easing.linear,
      useNativeDriver: true,
    })
  );

export const springPress = (value, toValue) =>
  Animated.spring(value, {
    toValue,
    friction: 5,
    tension: 120,
    useNativeDriver: true,
  });