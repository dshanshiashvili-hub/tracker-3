export interface Habit {
  id: number;
  name: string;
  icon: string;
  created_at: string;
  sort_order: number;
  is_active: 0 | 1;
}

export interface HabitLog {
  id: number;
  habit_id: number;
  log_date: string;
  completed: 1;
}

export interface HabitWithTodayStatus extends Habit {
  completedToday: boolean;
}

export interface HabitWithLogs extends Habit {
  logs: Set<string>;
}
