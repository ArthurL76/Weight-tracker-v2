import React, { useContext, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LabeledInput } from '@/components/LabeledInput';
import { PrimaryButton } from '@/components/PrimaryButton';
import { STORAGE_KEYS } from '@/constants/storageKeys';
import { AppContext } from '@/context/AppContext';
import { parseNumber, isPositiveNumber } from '@/utils/validation';

interface Props {
  onComplete: () => void;
}

export const OnboardingScreen: React.FC<Props> = ({ onComplete }) => {
  const { updateSettings } = useContext(AppContext);
  const [goalWeight, setGoalWeight] = useState('70');
  const [height, setHeight] = useState('');
  const [startDate, setStartDate] = useState(new Date().toISOString().slice(0, 10));
  const [reminderTime, setReminderTime] = useState('20:00');

  const handleSubmit = async () => {
    if (!isPositiveNumber(goalWeight)) {
      Alert.alert('Oups', 'Le poids objectif doit être un nombre positif.');
      return;
    }
    const [hour, minute] = reminderTime.split(':').map((value) => Number(value));
    if (!Number.isFinite(hour) || !Number.isFinite(minute)) {
      Alert.alert('Oups', "L'heure de rappel est invalide.");
      return;
    }
    await updateSettings({
      goalWeightKg: parseNumber(goalWeight),
      heightCm: height ? parseNumber(height) : undefined,
      startDate: new Date(startDate).toISOString(),
      reminderHour: hour,
      reminderMinute: minute,
      reminderEnabled: true,
    });
    await AsyncStorage.setItem(STORAGE_KEYS.onboarding, 'true');
    onComplete();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Bienvenue 👋</Text>
      <Text style={styles.subtitle}>Commençons par quelques informations de base.</Text>
      <LabeledInput
        label="Objectif de poids (kg)"
        value={goalWeight}
        onChangeText={setGoalWeight}
        keyboardType="numeric"
      />
      <LabeledInput
        label="Taille (cm) - optionnel"
        value={height}
        onChangeText={setHeight}
        keyboardType="numeric"
      />
      <LabeledInput
        label="Date de départ (YYYY-MM-DD)"
        value={startDate}
        onChangeText={setStartDate}
      />
      <LabeledInput
        label="Heure de rappel quotidienne (HH:MM)"
        value={reminderTime}
        onChangeText={setReminderTime}
      />
      <View style={styles.buttonWrapper}>
        <PrimaryButton label="Terminer" onPress={handleSubmit} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#FFFFFF',
    flexGrow: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B6B6B',
    marginBottom: 24,
  },
  buttonWrapper: {
    marginTop: 12,
  },
});
