import { foodAccessError } from '@/lib/backend/food-request';
import { NextRequest, NextResponse } from 'next/server';

export const revalidate = 900;

type MealDbMeal = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string | null;
  strCategory: string | null;
  strArea: string | null;
  strInstructions?: string | null;
  strTags?: string | null;
  strYoutube?: string | null;
  [key: `strIngredient${number}` | `strMeasure${number}`]: string | null | undefined;
};

export async function GET(request: NextRequest) {
  const accessError = await foodAccessError(request);
  if (accessError) return accessError;
  const query = request.nextUrl.searchParams.get('q')?.trim() ?? '';
  const category = request.nextUrl.searchParams.get('category')?.trim() ?? '';

  if (query.length > 80 || category.length > 60) {
    return NextResponse.json({ error: 'Busca muito longa.' }, { status: 400 });
  }

  const apiKey = process.env.MEALDB_API_KEY ?? '1';
  const endpoint = category
    ? `https://www.themealdb.com/api/json/v1/${apiKey}/filter.php?c=${encodeURIComponent(category)}`
    : `https://www.themealdb.com/api/json/v1/${apiKey}/search.php?s=${encodeURIComponent(query)}`;

  try {
    const response = await fetch(endpoint, { next: { revalidate: 900 }, signal: AbortSignal.timeout(8000) });
    if (!response.ok) {
      return NextResponse.json({ error: 'O catálogo de receitas está temporariamente indisponível.' }, { status: 502 });
    }

    const payload = await response.json() as { meals: MealDbMeal[] | null };
    const meals = (payload.meals ?? []).slice(0, 24).map((meal) => ({
      id: meal.idMeal,
      title: meal.strMeal,
      image: meal.strMealThumb,
      category: meal.strCategory ?? null,
      cuisine: meal.strArea ?? null,
      source: 'TheMealDB',
      sourceUrl: `https://www.themealdb.com/meal/${meal.idMeal}`,
    }));

    return NextResponse.json({ meals, source: 'TheMealDB', attribution: 'Receitas e imagens fornecidas por TheMealDB.' });
  } catch {
    return NextResponse.json({ error: 'Não foi possível consultar as receitas agora.' }, { status: 502 });
  }
}
