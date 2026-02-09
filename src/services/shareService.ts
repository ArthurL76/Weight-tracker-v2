import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import * as DocumentPicker from 'expo-document-picker';
import { entriesToCsv, csvToEntries } from '@/utils/csv';
import { WeightEntry } from '@/types/entry';

export const exportEntriesToCsv = async (entries: WeightEntry[]): Promise<void> => {
  const csv = entriesToCsv(entries);
  const fileUri = `${FileSystem.documentDirectory}weight_entries.csv`;
  await FileSystem.writeAsStringAsync(fileUri, csv, {
    encoding: FileSystem.EncodingType.UTF8,
  });
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(fileUri);
  }
};

export const importEntriesFromCsv = async (): Promise<WeightEntry[] | null> => {
  const result = await DocumentPicker.getDocumentAsync({
    type: 'text/csv',
    copyToCacheDirectory: true,
  });
  if (result.canceled || !result.assets?.length) return null;
  const asset = result.assets[0];
  const content = await FileSystem.readAsStringAsync(asset.uri, {
    encoding: FileSystem.EncodingType.UTF8,
  });
  return csvToEntries(content);
};
