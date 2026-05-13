import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { SectionHeader } from '@/components/section-header';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useManageHabits } from '@/hooks/use-manage-habits';
import type { Habit } from '@/db/types';

export default function HabitsScreen() {
  const router = useRouter();
  const { habits, archiveHabit } = useManageHabits();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <SectionHeader
        title="Habits"
        action={{ label: '+', onPress: () => router.push('/habit/new') }}
      />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {habits.length === 0 ? (
          <EmptyState
            message="You have no habits yet."
            actionLabel="Add your first habit"
            onAction={() => router.push('/habit/new')}
          />
        ) : (
          <View style={styles.list}>
            {habits.map(habit => (
              <HabitManageRow
                key={habit.id}
                habit={habit}
                onPress={() => router.push(`/habit/${habit.id}`)}
                onArchive={() => archiveHabit(habit.id)}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function HabitManageRow({
  habit,
  onPress,
  onArchive,
}: {
  habit: Habit;
  onPress: () => void;
  onArchive: () => void;
}) {
  return (
    <View style={styles.row}>
      <TouchableOpacity style={styles.rowMain} onPress={onPress} activeOpacity={0.7}>
        <View style={styles.iconWrap}>
          <IconSymbol name={habit.icon as any} size={22} color="#000000" />
        </View>
        <Text style={styles.name} numberOfLines={1}>{habit.name}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onArchive} hitSlop={12} style={styles.archiveBtn}>
        <IconSymbol name="trash" size={18} color="#CCCCCC" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  scroll: { flex: 1 },
  content: { paddingBottom: 32 },
  list: { marginTop: 4 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E5E5',
  },
  rowMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 14,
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
  archiveBtn: {
    padding: 8,
  },
});
