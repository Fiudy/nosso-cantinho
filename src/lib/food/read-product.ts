
export async function readProduct(_request: Request, context: { params: Promise<{ barcode: string }> }) {
  const { barcode } = await context.params;
  if (!/^\d{8,14}$/.test(barcode)) return Response.json({ error: 'Código de barras inválido.' }, { status: 400 });

  try {
    const response = await fetch(`https://world.openfoodfacts.org/api/v3/product/${barcode}.json`, {
      headers: { 'User-Agent': 'NossoCantinho/1.0 (+https://github.com/Fiudy/nosso-cantinho)' },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (response.status === 404) return Response.json({ error: 'Produto não encontrado.' }, { status: 404 });
    if (!response.ok) return Response.json({ error: 'Catálogo de produtos indisponível.' }, { status: 502 });

    const payload = await response.json() as {
      status?: 'success' | 'success_with_warnings' | 'success_with_errors' | 'failure';
      product?: {
        product_name?: string;
        brands?: string;
        image_front_url?: string;
        ingredients_text?: string;
        nutriments?: Record<string, string | number>;
        nutriscore_grade?: string;
      };
    };
    if ((payload.status !== 'success' && payload.status !== 'success_with_warnings') || !payload.product) {
      return Response.json({ error: 'O catálogo devolveu uma resposta inesperada.' }, { status: 502 });
    }

    const product = payload.product;
    return Response.json({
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
    return Response.json({ error: 'Não foi possível consultar este produto.' }, { status: 502 });
  }
}
