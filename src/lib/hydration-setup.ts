export type HydrationSetup = { weightGrams: number; heightCm: number; goalMl: number };

export function parseWeightGrams(raw: string): number | null {
  if (!/^\d{1,3}(?:[,.]\d{1,3})?$/.test(raw.trim())) return null;
  const grams = Math.round(Number(raw.trim().replace(',', '.')) * 1000);
  return grams >= 30_000 && grams <= 300_000 ? grams : null;
}

export function hydrationEstimate(grams: number | null): number | null {
  // Starting estimate only. For high extrapolations require a manually chosen goal.
  if (grams === null || grams < 30_000 || grams > 100_000) return null;
  return Math.round((grams / 1000 * 35) / 25) * 25;
}

export function validHydrationSetup(data: unknown): data is HydrationSetup {
  if (typeof data !== 'object' || data === null) return false;
  const { weightGrams, heightCm, goalMl } = data as Partial<HydrationSetup>;
  return typeof weightGrams === 'number' && Number.isInteger(weightGrams) && weightGrams >= 30_000 && weightGrams <= 300_000
    && typeof heightCm === 'number' && Number.isInteger(heightCm) && heightCm >= 100 && heightCm <= 250
    && typeof goalMl === 'number' && Number.isInteger(goalMl) && goalMl >= 250 && goalMl <= 8000;
}
