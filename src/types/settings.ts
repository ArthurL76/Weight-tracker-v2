export type WeightUnit = 'kg' | 'lb';

export interface UserSettings {
  goalWeightKg: number;
  heightCm?: number;
  startDate: string;
  reminderEnabled: boolean;
  reminderHour: number;
  reminderMinute: number;
  unit: WeightUnit;
  theme: 'light' | 'dark' | 'system';
  biometricLockEnabled: boolean;
  demoMode: boolean;
}
