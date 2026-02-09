import { WeightUnit } from '@/types/settings';

const KG_IN_LB = 2.20462;

export const kgToUnit = (kg: number, unit: WeightUnit): number => {
  return unit === 'kg' ? kg : kg * KG_IN_LB;
};

export const unitToKg = (value: number, unit: WeightUnit): number => {
  return unit === 'kg' ? value : value / KG_IN_LB;
};
