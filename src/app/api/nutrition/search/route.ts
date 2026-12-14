import { foodAccessError } from '@/lib/backend/food-request';
import { searchNutrition } from '@/lib/food/search-nutrition';

export async function GET(request: Request) {
  const accessError = await foodAccessError(request);
  if (accessError) return accessError;
  const result = await searchNutrition(request);
  result.headers.set('Cache-Control', 'private, no-store');
  return result;
}
