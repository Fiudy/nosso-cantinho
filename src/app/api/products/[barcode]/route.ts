import { NextRequest, NextResponse } from 'next/server';

export const revalidate = 3600;

export async function GET(_request: NextRequest, context: { params: Promise<{ barcode: string }> }) {
  const { barcode } = await context.params;
  if (!/^\d{8,14}$/.test(barcode)) return NextResponse.json({ error: 'Código de barras inválido.' }, { status: 400 });

  try {
    const response = await fetch(`https://world.openfoodfacts.org/api/v3/product/${barcode}.json`, {
      headers: { 'User-Agent': 'NossoCantinho/0.1 (food-information app)' },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return NextResponse.json({ error: 'Catálogo de produtos indisponível.' }, { status: 502 });

    const payload = await response.json() as {
      status: number;
      product?: {
        product_name?: string;
        brands?: string;
        image_front_url?: string;
        ingredients_text?: string;
        nutriments?: Record<string, string | number>;
        nutriscore_grade?: string;
      };
    };
    if (payload.status !== 1 || !payload.product) return NextResponse.json({ error: 'Produto não encontrado.' }, { status: 404 });

    const product = payload.product;
    return NextResponse.json({
      barcode,
      name: product.product_name ?? 'Produto sem nome cadastrado',
      brand: product.brands ?? null,
      image: product.image_front_url ?? null,
      ingredients: product.ingredients_text ?? null,
      nutrition: product.nutriments ?? {},
      nutritionGrade: product.nutriscore_grade ?? null,
      source: 'Open Food Facts',
    });
  } catch {
    return NextResponse.json({ error: 'Não foi possível consultar este produto.' }, { status: 502 });
  }
}
