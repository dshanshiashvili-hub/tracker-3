import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SectionHeader } from '@/components/section-header';
import { StatCard } from '@/components/stat-card';
import { useStats } from '@/hooks/use-stats';

export default function StatsScreen() {
  const { totalHabits, totalCompletions, bestStreak, completionRate7d } = useStats();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <SectionHeader title="Stats" />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>✦</Text>
          </View>
          <Text style={styles.wellDone}>Well done :)</Text>
        </View>
        <View style={styles.grid}>
          <View style={styles.gridRow}>
            <StatCard label="Habits" value={totalHabits} />
            <View style={styles.gap} />
            <StatCard label="Completions" value={totalCompletions} />
          </View>
          <View style={styles.gridRow}>
            <StatCard label="Best Streak" value={`${bestStreak}d`} />
            <View style={styles.gap} />
            <StatCard label="7-Day Rate" value={`${Math.round(completionRate7d * 100)}%`} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  hero: {
    alignItems: 'center',
    paddingVertical: 28,
  },
  logo: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  logoText: {
    fontSize: 32,
    color: '#FFFFFF',
  },
  wellDone: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000000',
    letterSpacing: -0.4,
  },
  grid: { gap: 12 },
  gridRow: { flexDirection: 'row' },
  gap: { width: 12 },
});
