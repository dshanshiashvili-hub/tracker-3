import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { HabitRow } from '@/components/habit-row';
import { SectionHeader } from '@/components/section-header';
import { useHabits } from '@/hooks/use-habits';
import { formatDisplayDate, getTodayISO } from '@/utils/date';

export default function TodayScreen() {
  const router = useRouter();
  const { habits, toggleToday } = useHabits();
  const subtitle = formatDisplayDate(getTodayISO());

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <SectionHeader title="Today" subtitle={subtitle} />
      <Text style={styles.greeting}>Good morning</Text>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {habits.length === 0 ? (
          <EmptyState
            message="No habits yet. Add one in the Habits tab."
            actionLabel="Go to Habits"
            onAction={() => router.push('/(tabs)/habits')}
          />
        ) : (
          <View style={styles.list}>
            {habits.map(habit => (
              <HabitRow
                key={habit.id}
                habit={habit}
                onToggle={toggleToday}
                onPress={id => router.push(`/habit/${id}`)}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  scroll: { flex: 1 },
  content: { paddingBottom: 32 },
  list: { marginTop: 4 },
  greeting: {
    fontSize: 15,
    color: '#999999',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
});
