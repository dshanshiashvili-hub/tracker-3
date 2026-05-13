import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatMonthYear, dateToISO, isPastDay, getTodayISO } from '@/utils/date';

const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const CELL_SIZE = 40;
const GAP = 4;

interface HeatmapGridProps {
  year: number;
  month: number;
  logDates: Set<string>;
}

export function HeatmapGrid({ year: initYear, month: initMonth, logDates }: HeatmapGridProps) {
  const [year, setYear] = useState(initYear);
  const [month, setMonth] = useState(initMonth);
  const today = getTodayISO();

  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;

  const goPrev = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  };

  const goNext = () => {
    const now = new Date();
    if (year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth())) return;
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  };

  const cells = Array.from({ length: totalCells }, (_, i) => {
    const dayNum = i - startOffset + 1;
    if (dayNum < 1 || dayNum > daysInMonth) return null;
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
    return iso;
  });

  return (
    <View style={styles.container}>
      <View style={styles.nav}>
        <Pressable onPress={goPrev} hitSlop={12} style={styles.navBtn}>
          <Text style={styles.navArrow}>‹</Text>
        </Pressable>
        <Text style={styles.monthLabel}>{formatMonthYear(year, month)}</Text>
        <Pressable onPress={goNext} hitSlop={12} style={styles.navBtn}>
          <Text style={styles.navArrow}>›</Text>
        </Pressable>
      </View>

      <View style={styles.dayRow}>
        {DAY_LABELS.map((d, i) => (
          <View key={i} style={styles.cell}>
            <Text style={styles.dayLabel}>{d}</Text>
          </View>
        ))}
      </View>

      <View style={styles.grid}>
        {cells.map((iso, i) => {
          if (!iso) return <View key={i} style={[styles.cell, styles.empty]} />;

          const done = logDates.has(iso);
          const past = isPastDay(iso);
          const isToday = iso === today;

          return (
            <View
              key={iso}
              style={[
                styles.cell,
                styles.square,
                done && styles.done,
                !done && past && styles.missed,
                isToday && !done && styles.todayEmpty,
              ]}
            >
              {!done && past && <Text style={styles.xMark}>×</Text>}
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  navBtn: {
    padding: 4,
  },
  navArrow: {
    fontSize: 28,
    color: '#000000',
    fontWeight: '300',
    lineHeight: 30,
  },
  monthLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000000',
    letterSpacing: 0.2,
  },
  dayRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    margin: GAP / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayLabel: {
    fontSize: 11,
    color: '#999999',
    fontWeight: '500',
    textTransform: 'uppercase',
  },
  empty: {
    backgroundColor: 'transparent',
  },
  square: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    backgroundColor: '#FFFFFF',
  },
  done: {
    backgroundColor: '#000000',
    borderColor: '#000000',
  },
  missed: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5E5E5',
  },
  todayEmpty: {
    borderColor: '#000000',
    borderWidth: 1.5,
  },
  xMark: {
    fontSize: 16,
    color: '#CCCCCC',
    fontWeight: '300',
  },
});
