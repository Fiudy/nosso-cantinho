import { NextRequest, NextResponse } from 'next/server';

export const revalidate = 3600;

type FdcFood = {
  fdcId: number;
  description: string;
  dataType?: string;
  foodNutrients?: Array<{ nutrientName?: string; value?: number; unitName?: string }>;
};

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q')?.trim() ?? '';
  if (query.length < 2 || query.length > 80) {
    return NextResponse.json({ error: 'Digite ao menos 2 caracteres para pesquisar.' }, { status: 400 });
  }

  const apiKey = process.env.USDA_FDC_API_KEY;
  if (!apiKey) return NextResponse.json({ error: 'Fonte nutricional complementar ainda não configurada.' }, { status: 503 });

  try {
    const url = new URL('https://api.nal.usda.gov/fdc/v1/foods/search');
    url.searchParams.set('query', query);
    url.searchParams.set('pageSize', '12');
    url.searchParams.set('api_key', apiKey);

    const response = await fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
    if (!response.ok) return NextResponse.json({ error: 'A consulta nutricional falhou.' }, { status: 502 });

    const payload = await response.json() as { foods?: FdcFood[] };
    const foods = (payload.foods ?? []).map((food) => ({
      id: food.fdcId,
      name: food.description,
      dataType: food.dataType ?? null,
      nutrients: (food.foodNutrients ?? []).map((nutrient) => ({
        name: nutrient.nutrientName ?? 'Nutriente',
        value: nutrient.value ?? null,
        unit: nutrient.unitName ?? null,
      })),
      source: 'USDA FoodData Central',
    }));
    return NextResponse.json({ foods, source: 'USDA FoodData Central' });
  } catch {
    return NextResponse.json({ error: 'Não foi possível consultar os dados nutricionais.' }, { status: 502 });
  }
}
