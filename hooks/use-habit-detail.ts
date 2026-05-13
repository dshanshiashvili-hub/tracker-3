import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';

import { computeCurrentStreak, computeLongestStreak } from '@/utils/streaks';
import type { Habit, HabitLog } from '@/db/types';

export function useHabitDetail(habitId: number) {
  const db = useSQLiteContext();
  const [habit, setHabit] = useState<Habit | null>(null);
  const [logs, setLogs] = useState<Set<string>>(new Set());
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    const h = await db.getFirstAsync<Habit>('SELECT * FROM habits WHERE id = ?', habitId);
    setHabit(h ?? null);

    const logRows = await db.getAllAsync<Pick<HabitLog, 'log_date'>>(
      'SELECT log_date FROM habit_logs WHERE habit_id = ? ORDER BY log_date',
      habitId,
    );
    const dateSet = new Set(logRows.map(r => r.log_date));
    setLogs(dateSet);
    setCurrentStreak(computeCurrentStreak(dateSet));
    setLongestStreak(computeLongestStreak(dateSet));
    setLoading(false);
  }, [db, habitId]);

  useEffect(() => { fetch(); }, [fetch]);

  return { habit, logs, currentStreak, longestStreak, loading, refetch: fetch };
}
