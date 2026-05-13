import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';

import type { Habit } from '@/db/types';

export function useManageHabits() {
  const db = useSQLiteContext();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    const rows = await db.getAllAsync<Habit>(
      'SELECT * FROM habits WHERE is_active = 1 ORDER BY sort_order, id',
    );
    setHabits(rows);
    setLoading(false);
  }, [db]);

  useEffect(() => { fetch(); }, [fetch]);

  const addHabit = useCallback(async (name: string, icon: string) => {
    const maxRow = await db.getFirstAsync<{ max_order: number | null }>(
      'SELECT MAX(sort_order) as max_order FROM habits',
    );
    const nextOrder = (maxRow?.max_order ?? -1) + 1;
    await db.runAsync(
      'INSERT INTO habits (name, icon, sort_order) VALUES (?, ?, ?)',
      name, icon, nextOrder,
    );
    await fetch();
  }, [db, fetch]);

  const archiveHabit = useCallback(async (habitId: number) => {
    await db.runAsync('UPDATE habits SET is_active = 0 WHERE id = ?', habitId);
    await fetch();
  }, [db, fetch]);

  const reorderHabits = useCallback(async (orderedIds: number[]) => {
    for (let i = 0; i < orderedIds.length; i++) {
      await db.runAsync('UPDATE habits SET sort_order = ? WHERE id = ?', i, orderedIds[i]);
    }
    await fetch();
  }, [db, fetch]);

  return { habits, loading, addHabit, archiveHabit, reorderHabits, refetch: fetch };
}
