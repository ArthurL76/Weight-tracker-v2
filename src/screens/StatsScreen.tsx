import React, { useContext, useMemo } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { AppContext } from '@/context/AppContext';
import { Card } from '@/components/Card';
import { getTrendSummary } from '@/utils/stats';
import { kgToUnit } from '@/utils/units';

export const StatsScreen: React.FC = () => {
  const { entries, settings } = useContext(AppContext);

  const summaries = useMemo(
    () => [7, 30, 90].map((days) => ({ days, summary: getTrendSummary(entries, days) })),
    [entries]
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Statistiques</Text>
      {summaries.map(({ days, summary }) => (
        <Card key={days}>
          <Text style={styles.cardTitle}>Sur {days} jours</Text>
          <Text>
            Variation : {kgToUnit(summary.change, settings.unit).toFixed(1)} {settings.unit}
          </Text>
          <Text>Tendance : {summary.trend}</Text>
          <Text>
            Min : {kgToUnit(summary.min, settings.unit).toFixed(1)} {settings.unit}
          </Text>
          <Text>
            Max : {kgToUnit(summary.max, settings.unit).toFixed(1)} {settings.unit}
          </Text>
          <Text>
            Projection simple : {kgToUnit(summary.projection, settings.unit).toFixed(1)} {settings.unit}
          </Text>
        </Card>
      ))}
      <Card>
        <Text style={styles.cardTitle}>Conseil</Text>
        <Text>Utilise ces données pour ajuster ton plan nutritionnel et sportif.</Text>
      </Card>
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
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
});
