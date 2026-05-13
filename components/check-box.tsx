import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';

interface CheckBoxProps {
  checked: boolean;
  onToggle: () => void;
  size?: number;
}

export function CheckBox({ checked, onToggle, size = 28 }: CheckBoxProps) {
  const scale = useRef(new Animated.Value(1)).current;
  const fill = useRef(new Animated.Value(checked ? 1 : 0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: checked ? 0.9 : 1, useNativeDriver: false, friction: 5 }),
      Animated.timing(fill, { toValue: checked ? 1 : 0, duration: 150, useNativeDriver: false }),
    ]).start();
  }, [checked]);

  const bg = fill.interpolate({ inputRange: [0, 1], outputRange: ['#FFFFFF', '#000000'] });
  const borderColor = fill.interpolate({ inputRange: [0, 1], outputRange: ['#000000', '#000000'] });

  const handlePress = () => {
    Animated.sequence([
      Animated.spring(scale, { toValue: 0.85, useNativeDriver: false, friction: 5 }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: false, friction: 5 }),
    ]).start();
    onToggle();
  };

  return (
    <Pressable onPress={handlePress} hitSlop={8}>
      <Animated.View
        style={[
          styles.box,
          { width: size, height: size, borderRadius: size * 0.2, backgroundColor: bg, borderColor, transform: [{ scale }] },
        ]}
      >
        {checked && (
          <Animated.Text style={[styles.check, { opacity: fill }]}>✓</Animated.Text>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 16,
  },
});
