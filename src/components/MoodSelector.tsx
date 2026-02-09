import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Mood } from '@/types/entry';

const moods: { label: string; value: Mood }[] = [
  { label: '😄', value: 'great' },
  { label: '🙂', value: 'good' },
  { label: '😐', value: 'neutral' },
  { label: '😕', value: 'bad' },
  { label: '😣', value: 'terrible' },
];

interface Props {
  value?: Mood;
  onChange: (value: Mood) => void;
}

export const MoodSelector: React.FC<Props> = ({ value, onChange }) => (
  <View style={styles.container}>
    {moods.map((mood) => (
      <Pressable
        key={mood.value}
        onPress={() => onChange(mood.value)}
        style={[styles.item, value === mood.value && styles.selected]}
      >
        <Text style={styles.label}>{mood.label}</Text>
      </Pressable>
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  item: {
    backgroundColor: '#F4F5F7',
    padding: 10,
    borderRadius: 12,
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  selected: {
    backgroundColor: '#DDE8FF',
  },
  label: {
    fontSize: 18,
  },
});
