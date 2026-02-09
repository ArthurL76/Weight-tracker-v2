export const formatDate = (iso: string): string => {
  const date = new Date(iso);
  return date.toLocaleDateString();
};

export const formatTime = (iso: string): string => {
  const date = new Date(iso);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export const startOfDay = (iso: string): Date => {
  const date = new Date(iso);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
};

export const daysBetween = (a: Date, b: Date): number => {
  const diffMs = b.getTime() - a.getTime();
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
};
