import React, { useContext, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { AppContext } from '@/context/AppContext';
import { LabeledInput } from '@/components/LabeledInput';
import { PrimaryButton } from '@/components/PrimaryButton';
import { demoEntries } from '@/data/demoEntries';
import { exportEntriesToCsv, importEntriesFromCsv } from '@/services/shareService';
import { snoozeReminder, requestNotificationPermission } from '@/services/notificationService';
import { canUseBiometrics } from '@/services/biometricService';
import { parseNumber, isPositiveNumber } from '@/utils/validation';

export const SettingsScreen: React.FC = () => {
  const { settings, updateSettings, entries, replaceEntries } = useContext(AppContext);
  const [goal, setGoal] = useState(settings.goalWeightKg.toString());
  const [reminderTime, setReminderTime] = useState(
    `${settings.reminderHour.toString().padStart(2, '0')}:${settings.reminderMinute
      .toString()
      .padStart(2, '0')}`
  );

  const handleSaveGoal = async () => {
    if (!isPositiveNumber(goal)) {
      Alert.alert('Oups', 'Le poids objectif doit être positif.');
      return;
    }
    await updateSettings({ goalWeightKg: parseNumber(goal) });
  };

  const handleReminderToggle = async (value: boolean) => {
    if (value) {
      const granted = await requestNotificationPermission();
      if (!granted) {
        Alert.alert('Notifications', "Autorisation refusée.");
        return;
      }
    }
    await updateSettings({ reminderEnabled: value });
  };

  const handleReminderTime = async () => {
    const [hour, minute] = reminderTime.split(':').map((value) => Number(value));
    if (!Number.isFinite(hour) || !Number.isFinite(minute)) {
      Alert.alert('Oups', "L'heure est invalide.");
      return;
    }
    await updateSettings({ reminderHour: hour, reminderMinute: minute });
  };

  const handleDemoMode = async (value: boolean) => {
    await updateSettings({ demoMode: value });
    if (value) {
      await replaceEntries(demoEntries);
    }
  };

  const handleBiometricToggle = async (value: boolean) => {
    if (value) {
      const available = await canUseBiometrics();
      if (!available) {
        Alert.alert('Biométrie', "FaceID/TouchID n'est pas disponible.");
        return;
      }
    }
    await updateSettings({ biometricLockEnabled: value });
  };

  const handleImport = async () => {
    const imported = await importEntriesFromCsv();
    if (!imported) return;
    await replaceEntries(imported);
    Alert.alert('Import', 'Import terminé.');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Paramètres</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Mode sombre</Text>
        <Switch
          value={settings.theme === 'dark'}
          onValueChange={(value) => updateSettings({ theme: value ? 'dark' : 'light' })}
        />
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Unité en livres (lb)</Text>
        <Switch
          value={settings.unit === 'lb'}
          onValueChange={(value) => updateSettings({ unit: value ? 'lb' : 'kg' })}
        />
      </View>
      <View style={styles.section}>
        <LabeledInput label="Objectif (kg)" value={goal} onChangeText={setGoal} keyboardType="numeric" />
        <PrimaryButton label="Mettre à jour l'objectif" onPress={handleSaveGoal} />
      </View>
      <View style={styles.section}>
        <View style={styles.row}>
          <Text style={styles.label}>Rappel quotidien</Text>
          <Switch value={settings.reminderEnabled} onValueChange={handleReminderToggle} />
        </View>
        <LabeledInput label="Heure (HH:MM)" value={reminderTime} onChangeText={setReminderTime} />
        <PrimaryButton label="Mettre à jour le rappel" onPress={handleReminderTime} />
        <PrimaryButton label="Snooze 30 min" onPress={() => void snoozeReminder()} variant="secondary" />
      </View>
      <View style={styles.section}>
        <View style={styles.row}>
          <Text style={styles.label}>Verrouillage FaceID/TouchID</Text>
          <Switch value={settings.biometricLockEnabled} onValueChange={handleBiometricToggle} />
        </View>
      </View>
      <View style={styles.section}>
        <View style={styles.row}>
          <Text style={styles.label}>Mode démo</Text>
          <Switch value={settings.demoMode} onValueChange={handleDemoMode} />
        </View>
      </View>
      <View style={styles.section}>
        <PrimaryButton label="Exporter CSV" onPress={() => void exportEntriesToCsv(entries)} />
        <PrimaryButton label="Importer CSV" onPress={handleImport} variant="secondary" />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#F6F8FB',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
  },
  section: {
    marginBottom: 24,
  },
});
