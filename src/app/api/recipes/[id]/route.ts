import { foodAccessError } from '@/lib/backend/food-request';
import { youtubeVideoId } from '@/lib/recipe-videos';
import { NextRequest, NextResponse } from 'next/server';

type MealDetail = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string | null;
  strCategory: string | null;
  strArea: string | null;
  strInstructions: string | null;
  strSource: string | null;
  strYoutube?: string | null;
  [key: `strIngredient${number}` | `strMeasure${number}`]: string | null | undefined;
};

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const accessError = await foodAccessError(request);
  if (accessError) return accessError;
  const { id } = await context.params;
  if (!/^\d{1,12}$/.test(id)) return NextResponse.json({ error: 'Identificador inválido.' }, { status: 400 });

  try {
    const key = process.env.MEALDB_API_KEY ?? '1';
    const response = await fetch(`https://www.themealdb.com/api/json/v1/${key}/lookup.php?i=${id}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return NextResponse.json({ error: 'Receita indisponível.' }, { status: 502 });
    const payload = await response.json() as { meals: MealDetail[] | null };
    const meal = payload.meals?.[0];
    if (!meal) return NextResponse.json({ error: 'Receita não encontrada.' }, { status: 404 });

    const ingredients = Array.from({ length: 20 }, (_, index) => {
      const n = index + 1;
      const ingredient = meal[`strIngredient${n}`]?.trim();
      const measure = meal[`strMeasure${n}`]?.trim();
      return ingredient ? { ingredient, measure: measure || null } : null;
    }).filter((item): item is { ingredient: string; measure: string | null } => item !== null);

    return NextResponse.json({
      id: meal.idMeal,
      title: meal.strMeal,
      image: meal.strMealThumb,
      category: meal.strCategory,
      cuisine: meal.strArea,
      instructions: meal.strInstructions,
      ingredients,
      videoId: youtubeVideoId(meal.strYoutube),
      source: 'TheMealDB',
      sourceUrl: meal.strSource || `https://www.themealdb.com/meal/${meal.idMeal}`,
    });
  } catch {
    return NextResponse.json({ error: 'Não foi possível carregar esta receita.' }, { status: 502 });
  }
}
