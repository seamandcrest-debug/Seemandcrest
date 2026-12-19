import { SIZE_CHART } from './support';

export function toCm(value, unit) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return unit === 'in' ? n * 2.54 : n;
}

export function toKg(value, unit) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return unit === 'lb' ? n * 0.453592 : n;
}

export function estimateChestInches(heightCm, weightKg) {
  const base = 28 + (heightCm - 150) * 0.18;
  return base + (weightKg - 55) * 0.28;
}

export function recommendSize(heightCm, weightKg) {
  if (heightCm < 120 || heightCm > 220 || weightKg < 30 || weightKg > 200) {
    return { error: 'Enter a height between 120–220 cm and a weight between 30–200 kg.' };
  }
  const chest = estimateChestInches(heightCm, weightKg);
  const rec = SIZE_CHART.find((row) => chest <= row[1]) || SIZE_CHART[SIZE_CHART.length - 1];
  const tooBig = chest > SIZE_CHART[SIZE_CHART.length - 1][1] + 2;
  return {
    size: rec[0],
    chest: Math.round(chest * 10) / 10,
    chartChest: rec[1],
    length: rec[4],
    sleeve: rec[3],
    tooBig,
  };
}
