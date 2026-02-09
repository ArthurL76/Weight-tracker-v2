import React, { useContext, useMemo, useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { AppContext } from '@/context/AppContext';
import { LabeledInput } from '@/components/LabeledInput';
import { PrimaryButton } from '@/components/PrimaryButton';
import { MoodSelector } from '@/components/MoodSelector';
import { WeightEntry } from '@/types/entry';
import { parseNumber, isPositiveNumber } from '@/utils/validation';
import { kgToUnit, unitToKg } from '@/utils/units';

interface Props {
  entry?: WeightEntry;
  onDone: () => void;
}

export const EntryScreen: React.FC<Props> = ({ entry, onDone }) => {
  const { addEntry, updateEntry, settings } = useContext(AppContext);
  const initialWeight = useMemo(() => {
    if (!entry) return '';
    return kgToUnit(entry.weightKg, settings.unit).toFixed(1);
  }, [entry, settings.unit]);
  const [weight, setWeight] = useState(initialWeight);
  const [date, setDate] = useState(entry?.date.slice(0, 16) ?? new Date().toISOString().slice(0, 16));
  const [note, setNote] = useState(entry?.note ?? '');
  const [mood, setMood] = useState(entry?.mood);
  const [photoUri, setPhotoUri] = useState(entry?.photoUri);

  const handlePickPhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission refusée', "L'accès à la galerie est requis.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (!result.canceled && result.assets.length > 0) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!isPositiveNumber(weight)) {
      Alert.alert('Oups', 'Le poids doit être un nombre positif.');
      return;
    }
    const normalized = unitToKg(parseNumber(weight), settings.unit);
    const payload: WeightEntry = {
      id: entry?.id ?? `entry-${Date.now()}`,
      weightKg: Number(normalized.toFixed(2)),
      date: new Date(date).toISOString(),
      note: note || undefined,
      mood,
      photoUri,
    };
    if (entry) {
      await updateEntry(payload);
    } else {
      await addEntry(payload);
    }
    onDone();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{entry ? 'Modifier' : 'Ajouter'} une mesure</Text>
      <LabeledInput
        label={`Poids (${settings.unit})`}
        value={weight}
        onChangeText={setWeight}
        keyboardType="numeric"
      />
      <LabeledInput
        label="Date & heure (YYYY-MM-DDTHH:MM)"
        value={date}
        onChangeText={setDate}
      />
      <LabeledInput label="Notes" value={note} onChangeText={setNote} />
      <Text style={styles.label}>Humeur</Text>
      <MoodSelector value={mood} onChange={setMood} />
      <View style={styles.photoWrapper}>
        {photoUri ? <Image source={{ uri: photoUri }} style={styles.photo} /> : null}
        <PrimaryButton label="Ajouter une photo" onPress={handlePickPhoto} variant="secondary" />
      </View>
      <PrimaryButton label="Enregistrer" onPress={handleSave} />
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
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  photoWrapper: {
    marginBottom: 16,
  },
  photo: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    marginBottom: 12,
  },
});
