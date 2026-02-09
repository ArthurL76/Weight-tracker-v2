import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '@/constants/storageKeys';
import { WeightEntry } from '@/types/entry';

export const getEntries = async (): Promise<WeightEntry[]> => {
  const raw = await AsyncStorage.getItem(STORAGE_KEYS.entries);
  if (!raw) return [];
  return JSON.parse(raw) as WeightEntry[];
};

export const saveEntries = async (entries: WeightEntry[]): Promise<void> => {
  await AsyncStorage.setItem(STORAGE_KEYS.entries, JSON.stringify(entries));
};
