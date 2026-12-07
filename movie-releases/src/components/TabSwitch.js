import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, Animated } from 'react-native';
import { tabStyles as s } from '../styles/tabStyles';

const TABS = [
  { key: 'now', label: 'Now Playing' },
  { key: 'upcoming', label: 'Upcoming' },
];

export default function TabSwitch({ active, onChange }) {
  const [width, setWidth] = useState(0);
  const x = useRef(new Animated.Value(0)).current;
  const tabWidth = (width - 8) / TABS.length;

  useEffect(() => {
    const index = TABS.findIndex((t) => t.key === active);
    Animated.spring(x, {
      toValue: index * tabWidth,
      friction: 7,
      tension: 90,
      useNativeDriver: true,
    }).start();
  }, [active, tabWidth, x]);

  return (
    <View style={s.wrap} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      {width > 0 && (
        <Animated.View
          style={[s.indicator, { width: tabWidth, transform: [{ translateX: x }] }]}
        />
      )}
      {TABS.map((t) => (
        <Pressable key={t.key} style={s.tab} onPress={() => onChange(t.key)}>
          <Text style={[s.label, active === t.key && s.labelActive]}>{t.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}