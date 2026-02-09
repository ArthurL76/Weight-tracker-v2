import React, { useContext, useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppContext } from '@/context/AppContext';
import { Card } from '@/components/Card';
import { PrimaryButton } from '@/components/PrimaryButton';
import { formatDate, formatTime } from '@/utils/date';
import { WeightEntry } from '@/types/entry';
import { kgToUnit } from '@/utils/units';

interface Props {
  onEdit: (entry: WeightEntry) => void;
}

type Range = '7j' | '30j' | '90j' | '1a';

const rangeMap: Record<Range, number> = {
  '7j': 7,
  '30j': 30,
  '90j': 90,
  '1a': 365,
};

export const HistoryScreen: React.FC<Props> = ({ onEdit }) => {
  const { entries, deleteEntry, settings } = useContext(AppContext);
  const [range, setRange] = useState<Range>('30j');

  const filtered = useMemo(() => {
    const days = rangeMap[range];
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    return entries
      .filter((entry) => new Date(entry.date) >= cutoff)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [entries, range]);

  const handleDelete = (id: string) => {
    Alert.alert('Supprimer', 'Supprimer cette entrée ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: () => void deleteEntry(id) },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Historique</Text>
      <View style={styles.filters}>
        {(Object.keys(rangeMap) as Range[]).map((value) => (
          <PrimaryButton
            key={value}
            label={value}
            onPress={() => setRange(value)}
            variant={range === value ? 'primary' : 'secondary'}
          />
        ))}
      </View>
      {filtered.map((entry) => (
        <Card key={entry.id}>
          <Text style={styles.weight}>
            {kgToUnit(entry.weightKg, settings.unit).toFixed(1)} {settings.unit}
          </Text>
          <Text style={styles.meta}>
            {formatDate(entry.date)} • {formatTime(entry.date)}
          </Text>
          {entry.note ? <Text style={styles.note}>{entry.note}</Text> : null}
          <View style={styles.actions}>
            <PrimaryButton label="Modifier" onPress={() => onEdit(entry)} variant="secondary" />
            <PrimaryButton label="Supprimer" onPress={() => handleDelete(entry.id)} variant="secondary" />
          </View>
        </Card>
      ))}
      {filtered.length === 0 ? <Text style={styles.empty}>Aucune entrée.</Text> : null}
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
    marginBottom: 12,
  },
  filters: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 16,
  },
  weight: {
    fontSize: 22,
    fontWeight: '700',
  },
  meta: {
    color: '#6B6B6B',
    marginBottom: 8,
  },
  note: {
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  empty: {
    color: '#6B6B6B',
  },
});
