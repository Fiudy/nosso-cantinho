export function waterCelebration(
  saved: boolean, previousMl: number | null, amountMl: number, goalMl: number,
): 'glass' | 'goal' | null {
  if (!saved) return null;
  return previousMl !== null && previousMl < goalMl && previousMl + amountMl >= goalMl ? 'goal' : 'glass';
}
