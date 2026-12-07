import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

export default function useLoop(factory, initial = 0) {
  const value = useRef(new Animated.Value(initial)).current;

  useEffect(() => {
    const animation = factory(value);
    animation.start();
    return () => animation.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return value;
}