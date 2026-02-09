import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { WeightEntry } from '@/types/entry';
import { UserSettings } from '@/types/settings';
import { defaultSettings, getSettings, saveSettings } from '@/storage/settingsStorage';
import { getEntries, saveEntries } from '@/storage/entryStorage';
import { demoEntries } from '@/data/demoEntries';
import { scheduleDailyReminder } from '@/services/notificationService';

interface AppContextValue {
  entries: WeightEntry[];
  settings: UserSettings;
  updateSettings: (update: Partial<UserSettings>) => Promise<void>;
  addEntry: (entry: WeightEntry) => Promise<void>;
  updateEntry: (entry: WeightEntry) => Promise<void>;
  deleteEntry: (id: string) => Promise<void>;
  replaceEntries: (entries: WeightEntry[]) => Promise<void>;
}

export const AppContext = createContext<AppContextValue>({
  entries: [],
  settings: defaultSettings,
  updateSettings: async () => undefined,
  addEntry: async () => undefined,
  updateEntry: async () => undefined,
  deleteEntry: async () => undefined,
  replaceEntries: async () => undefined,
});

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [entries, setEntries] = useState<WeightEntry[]>([]);
  const [settings, setSettings] = useState<UserSettings>(defaultSettings);

  useEffect(() => {
    const load = async () => {
      const storedSettings = await getSettings();
      const storedEntries = await getEntries();
      setSettings(storedSettings);
      setEntries(storedSettings.demoMode ? demoEntries : storedEntries);
      await scheduleDailyReminder(storedSettings);
    };
    void load();
  }, []);

  const updateSettings = useCallback(async (update: Partial<UserSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...update };
      void saveSettings(next);
      void scheduleDailyReminder(next);
      return next;
    });
  }, []);

  const persistEntries = useCallback(async (next: WeightEntry[]) => {
    setEntries(next);
    await saveEntries(next);
  }, []);

  const addEntry = useCallback(
    async (entry: WeightEntry) => {
      await persistEntries([...entries, entry]);
    },
    [entries, persistEntries]
  );

  const updateEntry = useCallback(
    async (entry: WeightEntry) => {
      const next = entries.map((item) => (item.id === entry.id ? entry : item));
      await persistEntries(next);
    },
    [entries, persistEntries]
  );

  const deleteEntry = useCallback(
    async (id: string) => {
      const next = entries.filter((entry) => entry.id !== id);
      await persistEntries(next);
    },
    [entries, persistEntries]
  );

  const replaceEntries = useCallback(
    async (nextEntries: WeightEntry[]) => {
      await persistEntries(nextEntries);
    },
    [persistEntries]
  );

  const value = useMemo(
    () => ({ entries, settings, updateSettings, addEntry, updateEntry, deleteEntry, replaceEntries }),
    [entries, settings, updateSettings, addEntry, updateEntry, deleteEntry, replaceEntries]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
