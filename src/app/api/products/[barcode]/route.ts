import { foodAccessError } from '@/lib/backend/food-request';
import { readProduct } from '@/lib/food/read-product';

export async function GET(request: Request, context: { params: Promise<{ barcode: string }> }) {
  const accessError = await foodAccessError(request);
  if (accessError) return accessError;
  const result = await readProduct(request, context);
  result.headers.set('Cache-Control', 'private, no-store');
  return result;
}
