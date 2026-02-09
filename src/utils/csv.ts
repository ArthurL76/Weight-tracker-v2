import { WeightEntry } from '@/types/entry';

const HEADERS = ['id', 'weightKg', 'date', 'note', 'mood', 'photoUri'];

export const entriesToCsv = (entries: WeightEntry[]): string => {
  const rows = entries.map((entry) =>
    [
      entry.id,
      entry.weightKg,
      entry.date,
      entry.note ?? '',
      entry.mood ?? '',
      entry.photoUri ?? '',
    ].map((value) => `"${String(value).replace(/"/g, '""')}"`).join(',')
  );
  return [HEADERS.join(','), ...rows].join('\n');
};

export const csvToEntries = (csv: string): WeightEntry[] => {
  const [headerLine, ...lines] = csv.trim().split(/\r?\n/);
  if (!headerLine) return [];
  const headers = headerLine.split(',').map((header) => header.replace(/"/g, ''));
  return lines
    .filter(Boolean)
    .map((line) =>
      line
        .split(',')
        .map((value) => value.replace(/^"|"$/g, '').replace(/""/g, '"'))
    )
    .map((values) => {
      const record: Record<string, string> = {};
      headers.forEach((header, index) => {
        record[header] = values[index] ?? '';
      });
      return {
        id: record.id,
        weightKg: Number(record.weightKg),
        date: record.date,
        note: record.note || undefined,
        mood: (record.mood as WeightEntry['mood']) || undefined,
        photoUri: record.photoUri || undefined,
      } as WeightEntry;
    })
    .filter((entry) => Number.isFinite(entry.weightKg) && Boolean(entry.date));
};
