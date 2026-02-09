import * as Notifications from 'expo-notifications';
import { UserSettings } from '@/types/settings';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const REMINDER_ID = 'daily-reminder';

export const requestNotificationPermission = async (): Promise<boolean> => {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
};

export const scheduleDailyReminder = async (settings: UserSettings): Promise<void> => {
  if (!settings.reminderEnabled) {
    await Notifications.cancelScheduledNotificationAsync(REMINDER_ID);
    return;
  }
  await Notifications.cancelScheduledNotificationAsync(REMINDER_ID);
  await Notifications.scheduleNotificationAsync({
    identifier: REMINDER_ID,
    content: {
      title: 'Petit rappel poids',
      body: 'Pense à enregistrer ton poids du jour.',
    },
    trigger: {
      hour: settings.reminderHour,
      minute: settings.reminderMinute,
      repeats: true,
    },
  });
};

export const snoozeReminder = async (): Promise<void> => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Rappel reporté',
      body: 'Tu as reporté de 30 minutes.',
    },
    trigger: {
      seconds: 30 * 60,
    },
  });
};
