import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HeatmapGrid } from '@/components/heatmap-grid';
import { SectionHeader } from '@/components/section-header';
import { StatCard } from '@/components/stat-card';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useHabitDetail } from '@/hooks/use-habit-detail';

export default function HabitDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { habit, logs, currentStreak, longestStreak, loading } = useHabitDetail(Number(id));

  if (loading || !habit) return null;

  const now = new Date();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12} style={styles.back}>
          <IconSymbol name="chevron.right" size={22} color="#000000" style={{ transform: [{ rotate: '180deg' }] }} />
        </Pressable>
        <Text style={styles.title}>{habit.name}</Text>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.statRow}>
          <StatCard label="Streak" value={`${currentStreak}d`} />
          <View style={{ width: 12 }} />
          <StatCard label="Best" value={`${longestStreak}d`} />
          <View style={{ width: 12 }} />
          <StatCard label="Total" value={logs.size} />
        </View>

        <View style={styles.heatmap}>
          <HeatmapGrid
            year={now.getFullYear()}
            month={now.getMonth()}
            logDates={logs}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
    gap: 12,
  },
  back: {
    padding: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000000',
    letterSpacing: -0.3,
  },
  scroll: { flex: 1 },
  content: { paddingBottom: 40 },
  statRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 8,
  },
  heatmap: {
    marginTop: 24,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E5E5E5',
    paddingTop: 16,
  },
});
