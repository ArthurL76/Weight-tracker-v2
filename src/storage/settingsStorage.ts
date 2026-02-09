import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '@/constants/storageKeys';
import { UserSettings } from '@/types/settings';

export const defaultSettings: UserSettings = {
  goalWeightKg: 70,
  heightCm: undefined,
  startDate: new Date().toISOString(),
  reminderEnabled: true,
  reminderHour: 20,
  reminderMinute: 0,
  unit: 'kg',
  theme: 'system',
  biometricLockEnabled: false,
  demoMode: false,
};

export const getSettings = async (): Promise<UserSettings> => {
  const raw = await AsyncStorage.getItem(STORAGE_KEYS.settings);
  if (!raw) return defaultSettings;
  return { ...defaultSettings, ...JSON.parse(raw) } as UserSettings;
};

export const saveSettings = async (settings: UserSettings): Promise<void> => {
  await AsyncStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
};
