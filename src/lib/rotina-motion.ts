export function meterRatio(amount: number | null, total: number) {
  if (amount === null || !Number.isFinite(amount) || !Number.isFinite(total) || total <= 0) return 0;
  return Math.min(1, Math.max(0, amount / total));
}

export function dayDirection(previous: string, next: string) {
  if (!previous || previous === next) return 'still';
  return next > previous ? 'forward' : 'back';
}

export function savedOnDay(confirmed: boolean, start: number, current: number) {
  return confirmed && start === current;
}

export function shoppingProgress(rows: readonly { checked: boolean }[]) {
  const checked = rows.filter(row=>row.checked).length;
  return { checked, total: rows.length, ratio: meterRatio(checked, rows.length) };
}
