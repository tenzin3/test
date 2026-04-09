export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

export const formatDate = (date: Date): string => date.toISOString().split("T")[0];
