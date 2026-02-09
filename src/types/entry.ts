export type Mood = 'great' | 'good' | 'neutral' | 'bad' | 'terrible';

export interface WeightEntry {
  id: string;
  weightKg: number;
  date: string; // ISO string
  note?: string;
  mood?: Mood;
  photoUri?: string;
}
