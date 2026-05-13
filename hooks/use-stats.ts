import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';
import { useFocusEffect } from 'expo-router';

import { getTodayISO } from '@/utils/date';
import { computeLongestStreak } from '@/utils/streaks';
import type { Habit, HabitLog } from '@/db/types';

export function useStats() {
  const db = useSQLiteContext();
  const [totalHabits, setTotalHabits] = useState(0);
  const [totalCompletions, setTotalCompletions] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [completionRate7d, setCompletionRate7d] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    const habits = await db.getAllAsync<Pick<Habit, 'id'>>(
      'SELECT id FROM habits WHERE is_active = 1',
    );
    setTotalHabits(habits.length);

    const completions = await db.getFirstAsync<{ count: number }>(
      'SELECT COUNT(*) as count FROM habit_logs',
    );
    setTotalCompletions(completions?.count ?? 0);

    const today = getTodayISO();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    const start = sevenDaysAgo.toISOString().slice(0, 10);

    const logs7d = await db.getFirstAsync<{ count: number }>(
      'SELECT COUNT(*) as count FROM habit_logs WHERE log_date >= ? AND log_date <= ?',
      start, today,
    );
    const possible = habits.length * 7;
    setCompletionRate7d(possible > 0 ? (logs7d?.count ?? 0) / possible : 0);

    let globalBest = 0;
    for (const { id } of habits) {
      const logRows = await db.getAllAsync<Pick<HabitLog, 'log_date'>>(
        'SELECT log_date FROM habit_logs WHERE habit_id = ?',
        id,
      );
      const dateSet = new Set(logRows.map(r => r.log_date));
      const streak = computeLongestStreak(dateSet);
      if (streak > globalBest) globalBest = streak;
    }
    setBestStreak(globalBest);
    setLoading(false);
  }, [db]);

  useEffect(() => { fetch(); }, [fetch]);
  useFocusEffect(useCallback(() => { fetch(); }, [fetch]));

  return { totalHabits, totalCompletions, bestStreak, completionRate7d, loading };
}
