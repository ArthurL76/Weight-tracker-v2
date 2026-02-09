import { WeightEntry } from '@/types/entry';

export const demoEntries: WeightEntry[] = [
  {
    id: 'demo-1',
    weightKg: 78.4,
    date: new Date(Date.now() - 7 * 86400000).toISOString(),
    note: 'Premier jour 🎉',
    mood: 'good',
  },
  {
    id: 'demo-2',
    weightKg: 77.9,
    date: new Date(Date.now() - 4 * 86400000).toISOString(),
    note: 'Séance de sport',
    mood: 'great',
  },
  {
    id: 'demo-3',
    weightKg: 77.2,
    date: new Date(Date.now() - 1 * 86400000).toISOString(),
    note: 'Hydratation OK',
    mood: 'neutral',
  },
];
