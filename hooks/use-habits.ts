import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';
import { useFocusEffect } from 'expo-router';

import { getTodayISO } from '@/utils/date';
import type { HabitWithTodayStatus } from '@/db/types';

export function useHabits() {
  const db = useSQLiteContext();
  const [habits, setHabits] = useState<HabitWithTodayStatus[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    const today = getTodayISO();
    const rows = await db.getAllAsync<HabitWithTodayStatus & { completed_today: number | null }>(
      `SELECT h.*, hl.completed AS completed_today
       FROM habits h
       LEFT JOIN habit_logs hl ON hl.habit_id = h.id AND hl.log_date = ?
       WHERE h.is_active = 1
       ORDER BY h.sort_order, h.id`,
      today,
    );
    setHabits(rows.map(r => ({ ...r, completedToday: r.completed_today === 1 })));
    setLoading(false);
  }, [db]);

  useEffect(() => { fetch(); }, [fetch]);
  useFocusEffect(useCallback(() => { fetch(); }, [fetch]));

  const toggleToday = useCallback(async (habitId: number) => {
    const today = getTodayISO();
    const existing = await db.getFirstAsync<{ id: number }>(
      'SELECT id FROM habit_logs WHERE habit_id = ? AND log_date = ?',
      habitId, today,
    );
    if (existing) {
      await db.runAsync('DELETE FROM habit_logs WHERE id = ?', existing.id);
    } else {
      await db.runAsync(
        'INSERT INTO habit_logs (habit_id, log_date) VALUES (?, ?)',
        habitId, today,
      );
    }
    await fetch();
  }, [db, fetch]);

  return { habits, loading, toggleToday, refetch: fetch };
}
