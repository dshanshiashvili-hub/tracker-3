import { type SQLiteDatabase } from 'expo-sqlite';

const PRESET_HABITS = [
  { name: 'Exercise', icon: 'figure.walk' },
  { name: 'Meditate', icon: 'brain.head.profile' },
  { name: 'Read', icon: 'book.closed' },
  { name: 'Drink Water', icon: 'drop' },
  { name: 'Sleep 8h', icon: 'moon.zzz' },
];

export async function initializeDatabase(db: SQLiteDatabase): Promise<void> {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS habits (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      name       TEXT    NOT NULL,
      icon       TEXT    NOT NULL DEFAULT 'circle',
      created_at TEXT    NOT NULL DEFAULT (date('now')),
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_active  INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS habit_logs (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      habit_id   INTEGER NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
      log_date   TEXT    NOT NULL,
      completed  INTEGER NOT NULL DEFAULT 1,
      UNIQUE(habit_id, log_date)
    );

    CREATE INDEX IF NOT EXISTS idx_habit_logs_habit_id ON habit_logs(habit_id);
    CREATE INDEX IF NOT EXISTS idx_habit_logs_log_date  ON habit_logs(log_date);
  `);

  const existing = await db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM habits');
  if (existing?.count === 0) {
    for (let i = 0; i < PRESET_HABITS.length; i++) {
      const { name, icon } = PRESET_HABITS[i];
      await db.runAsync(
        'INSERT INTO habits (name, icon, sort_order) VALUES (?, ?, ?)',
        name, icon, i,
      );
    }
  }
}
