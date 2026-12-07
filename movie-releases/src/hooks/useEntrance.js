import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { fadeSlideIn } from '../theme/animations';

export default function useEntrance(delay = 0) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    fadeSlideIn(progress, { delay }).start();
  }, [delay, progress]);

  return {
    opacity: progress,
    transform: [
      {
        translateY: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [30, 0],
        }),
      },
    ],
  };
}