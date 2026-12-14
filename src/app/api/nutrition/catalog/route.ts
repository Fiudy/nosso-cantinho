import { foodAccessError } from '@/lib/backend/food-request';
import { browseCatalog, calculateCatalogMeal } from '@/lib/food/catalog-api';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request:Request) {
  const access = await foodAccessError(request);
  return access ?? browseCatalog(request);
}
export async function POST(request:Request) {
  const access = await foodAccessError(request);
  return access ?? await calculateCatalogMeal(request);
}
