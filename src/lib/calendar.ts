const two = (value: number) => String(value).padStart(2, '0');

export function localDay(date: Date) {
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}

export function moveDay(date: Date, days: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function startOfDay(date: Date) {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

export function weekDays(date: Date, offset = 0) {
  const monday = moveDay(startOfDay(date), offset * 7 - (date.getDay() + 6) % 7);
  return Array.from({ length: 7 }, (_, index) => moveDay(monday, index));
}

export const dateLabel = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short' });
export const weekLabel = new Intl.DateTimeFormat('pt-BR', { weekday: 'short' });
export const formatLitres = (ml: number) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 3 }).format(ml / 1000);

// Hydration follows the couple's home timezone, not the device's timezone.
const hydrationZone = 'America/Bahia';
const hydrationDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: hydrationZone, year: 'numeric', month: '2-digit', day: '2-digit',
});
export const hydrationDay = (date: Date) => hydrationDate.format(date);
export const startOfHydrationDay = (date: Date) => new Date(hydrationDay(date) + 'T00:00:00-03:00');
export const moveHydrationDay = (day: Date, days: number) => new Date(day.getTime() + days * 86_400_000);
export const hydrationDateLabel = new Intl.DateTimeFormat('pt-BR', { timeZone: hydrationZone, day: 'numeric', month: 'short' });
export const hydrationWeekLabel = new Intl.DateTimeFormat('pt-BR', { timeZone: hydrationZone, weekday: 'short' });
export const hydrationTimeLabel = new Intl.DateTimeFormat('pt-BR', { timeZone: hydrationZone, hour: '2-digit', minute: '2-digit' });
