import { getChangeForDays, getTrendSummary, movingAverage } from '@/utils/stats';
import { WeightEntry } from '@/types/entry';

const entries: WeightEntry[] = [
  { id: '1', weightKg: 80, date: '2024-01-01T10:00:00.000Z' },
  { id: '2', weightKg: 79.5, date: '2024-01-08T10:00:00.000Z' },
  { id: '3', weightKg: 79.0, date: '2024-01-15T10:00:00.000Z' },
];

describe('stats utils', () => {
  it('calculates change for days', () => {
    expect(getChangeForDays(entries, 7)).toBeCloseTo(-0.5, 1);
  });

  it('summarizes trend', () => {
    const summary = getTrendSummary(entries, 14);
    expect(summary.trend).toBe('loss');
    expect(summary.min).toBe(79.0);
  });

  it('computes moving average', () => {
    const averages = movingAverage(entries, 2);
    expect(averages).toEqual([80, 79.75, 79.25]);
  });
});
