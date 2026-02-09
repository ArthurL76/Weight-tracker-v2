import React, { useContext, useMemo } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { AppContext } from '@/context/AppContext';
import { Card } from '@/components/Card';
import { PrimaryButton } from '@/components/PrimaryButton';
import { getWeightByDate, movingAverage } from '@/utils/stats';
import { kgToUnit } from '@/utils/units';

interface Props {
  onAddEntry: () => void;
}

export const HomeScreen: React.FC<Props> = ({ onAddEntry }) => {
  const { entries, settings } = useContext(AppContext);
  const sorted = useMemo(() => getWeightByDate(entries), [entries]);
  const latest = sorted[sorted.length - 1];
  const chartData = sorted.slice(-7);
  const averages = movingAverage(chartData, 3);

  const labels = chartData.map((entry) => new Date(entry.date).getDate().toString());
  const data = chartData.map((entry) => kgToUnit(entry.weightKg, settings.unit));

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Bonjour ✨</Text>
      <Card>
        <Text style={styles.cardTitle}>Dernier poids</Text>
        <Text style={styles.value}>
          {latest ? kgToUnit(latest.weightKg, settings.unit).toFixed(1) : '--'} {settings.unit}
        </Text>
        <Text style={styles.helper}>
          Objectif : {kgToUnit(settings.goalWeightKg, settings.unit).toFixed(1)} {settings.unit}
        </Text>
      </Card>
      <Card>
        <Text style={styles.cardTitle}>Courbe des 7 derniers jours</Text>
        {chartData.length > 0 ? (
          <LineChart
            data={{
              labels,
              datasets: [
                { data, color: () => '#2E7CF6' },
                { data: averages.map((value) => kgToUnit(value, settings.unit)), color: () => '#99B9FF' },
              ],
              legend: ['Poids', 'Moyenne'],
            }}
            width={Dimensions.get('window').width - 64}
            height={220}
            chartConfig={{
              backgroundColor: '#FFFFFF',
              backgroundGradientFrom: '#FFFFFF',
              backgroundGradientTo: '#FFFFFF',
              decimalPlaces: 1,
              color: () => '#2E7CF6',
              labelColor: () => '#6B6B6B',
            }}
            bezier
            style={styles.chart}
          />
        ) : (
          <Text style={styles.empty}>Ajoute ta première mesure pour voir la courbe.</Text>
        )}
      </Card>
      <PrimaryButton label="Ajouter une mesure" onPress={onAddEntry} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#F6F8FB',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  value: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 4,
  },
  helper: {
    fontSize: 14,
    color: '#6B6B6B',
  },
  chart: {
    marginTop: 8,
    borderRadius: 12,
  },
  empty: {
    color: '#6B6B6B',
  },
});
