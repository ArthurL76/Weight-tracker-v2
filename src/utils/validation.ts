export const isPositiveNumber = (value: string): boolean => {
  const number = Number(value);
  return Number.isFinite(number) && number > 0;
};

export const parseNumber = (value: string): number => {
  return Number(value.replace(',', '.'));
};
