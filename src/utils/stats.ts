import { WeightEntry } from '@/types/entry';

export interface TrendSummary {
  change: number;
  trend: 'loss' | 'gain' | 'stable';
  min: number;
  max: number;
  projection: number;
}

export const getWeightByDate = (entries: WeightEntry[]): WeightEntry[] => {
  return [...entries].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

export const getChangeForDays = (entries: WeightEntry[], days: number): number => {
  if (entries.length === 0) return 0;
  const sorted = getWeightByDate(entries);
  const latest = sorted[sorted.length - 1];
  const cutoff = new Date(latest.date);
  cutoff.setDate(cutoff.getDate() - days);
  const closest = sorted.find((entry) => new Date(entry.date) >= cutoff);
  if (!closest) return latest.weightKg - sorted[0].weightKg;
  return latest.weightKg - closest.weightKg;
};

export const getTrendSummary = (entries: WeightEntry[], days: number): TrendSummary => {
  if (entries.length === 0) {
    return { change: 0, trend: 'stable', min: 0, max: 0, projection: 0 };
  }
  const sorted = getWeightByDate(entries);
  const weights = sorted.map((entry) => entry.weightKg);
  const min = Math.min(...weights);
  const max = Math.max(...weights);
  const change = getChangeForDays(entries, days);
  const trend = change > 0.3 ? 'gain' : change < -0.3 ? 'loss' : 'stable';
  const projection = sorted[sorted.length - 1].weightKg + change;
  return { change, trend, min, max, projection };
};

export const movingAverage = (entries: WeightEntry[], windowSize: number): number[] => {
  const sorted = getWeightByDate(entries);
  return sorted.map((_, index) => {
    const start = Math.max(0, index - windowSize + 1);
    const slice = sorted.slice(start, index + 1);
    const total = slice.reduce((sum, entry) => sum + entry.weightKg, 0);
    return total / slice.length;
  });
};
