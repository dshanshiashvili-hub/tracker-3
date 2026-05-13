import { Pressable, StyleSheet, Text, View } from 'react-native';
import { IconSymbol } from './ui/icon-symbol';
import { CheckBox } from './check-box';
import type { HabitWithTodayStatus } from '@/db/types';

interface HabitRowProps {
  habit: HabitWithTodayStatus;
  onToggle: (habitId: number) => void;
  onPress?: (habitId: number) => void;
  showCheckbox?: boolean;
}

export function HabitRow({ habit, onToggle, onPress, showCheckbox = true }: HabitRowProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      onPress={() => onPress?.(habit.id)}
    >
      <View style={styles.iconWrap}>
        <IconSymbol name={habit.icon as any} size={22} color="#000000" />
      </View>
      <Text style={styles.name} numberOfLines={1}>{habit.name}</Text>
      {showCheckbox && (
        <CheckBox
          checked={habit.completedToday}
          onToggle={() => onToggle(habit.id)}
        />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 14,
  },
  pressed: {
    backgroundColor: '#F5F5F5',
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
  },
});
