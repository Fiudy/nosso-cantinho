
type Nutrient = { name: string; value: number; unit: string | null };
type Food = { id: string; name: string; source: string; nutrients: Nutrient[]; basis?: string; dataType?: string | null };
type Source = { id: 'taco' | 'usda'; label: string; status: 'ok' | 'unavailable' | 'not-configured' };
type FdcFood = {
  fdcId: number;
  description: string;
  dataType?: string;
  foodNutrients?: Array<{ nutrientName?: string; value?: number; unitName?: string }>;
};
type TacoFood = {
  id: number;
  name: string;
  description?: string;
  baseQty?: number;
  kcal?: number | null;
  protein?: number | null;
  carbohydrate?: number | null;
  lipids?: number | null;
  dietaryFiber?: number | null;
  calcium?: number | null;
  sodium?: number | null;
  iron?: number | null;
  vitaminC?: number | null;
};

const tacoHost = 'taco-api-br1.p.rapidapi.com';
const tacoLabel = 'TACO (TacoAPI)';
const usdaLabel = 'USDA FoodData Central';
const tacoNutrients = [
  ['kcal', 'Energia', 'kcal'], ['protein', 'Proteína', 'g'], ['carbohydrate', 'Carboidratos', 'g'],
  ['lipids', 'Gorduras', 'g'], ['dietaryFiber', 'Fibra alimentar', 'g'], ['calcium', 'Cálcio', 'mg'],
  ['sodium', 'Sódio', 'mg'], ['iron', 'Ferro', 'mg'], ['vitaminC', 'Vitamina C', 'mg'],
] as const;
const isNumber = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0;

async function searchTaco(query: string, key: string): Promise<Food[]> {
  const url = new URL('https://' + tacoHost + '/foods');
  url.searchParams.set('q', query);
  url.searchParams.set('limit', '12');
  const response = await fetch(url, {
    headers: { 'X-RapidAPI-Key': key, 'X-RapidAPI-Host': tacoHost, Accept: 'application/json' },
    redirect: 'error',
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error('TacoAPI unavailable');
  const payload = await response.json() as { results?: TacoFood[] };
  if (!Array.isArray(payload?.results)) throw new Error('Unexpected TacoAPI response');
  return payload.results.slice(0, 12).flatMap((food) => {
    if (!food || !Number.isInteger(food.id) || typeof food.name !== 'string' || !food.name.trim()) return [];
    return [{
      id: 'taco-' + food.id,
      name: food.name.trim(),
      basis: isNumber(food.baseQty) && food.baseQty > 0 ? 'Por ' + food.baseQty + ' g.' : undefined,
      nutrients: tacoNutrients.flatMap(([field, name, unit]) => {
        const value = food[field];
        return isNumber(value) ? [{ name, value, unit }] : [];
      }),
      source: tacoLabel,
    }];
  });
}

async function searchUsda(query: string, key: string): Promise<Food[]> {
  const url = new URL('https://api.nal.usda.gov/fdc/v1/foods/search');
  url.searchParams.set('query', query);
  url.searchParams.set('pageSize', '12');
  url.searchParams.set('api_key', key);
  const response = await fetch(url, { redirect: 'error', next: { revalidate: 3600 }, signal: AbortSignal.timeout(6000) });
  if (!response.ok) throw new Error('FoodData Central unavailable');
  const payload = await response.json() as { foods?: FdcFood[] };
  if (!Array.isArray(payload?.foods)) throw new Error('Unexpected FoodData Central response');
  return payload.foods.slice(0, 12).flatMap((food) => {
    if (!food || !Number.isInteger(food.fdcId) || typeof food.description !== 'string' || !food.description.trim()) return [];
    return [{
      id: 'usda-' + food.fdcId,
      name: food.description.trim(),
      dataType: food.dataType ?? null,
      nutrients: (Array.isArray(food.foodNutrients) ? food.foodNutrients : []).flatMap((nutrient) =>
        nutrient && isNumber(nutrient.value) ? [{
          name: typeof nutrient.nutrientName === 'string' ? nutrient.nutrientName : 'Nutriente',
          value: nutrient.value,
          unit: typeof nutrient.unitName === 'string' ? nutrient.unitName : null,
        }] : []
      ),
      source: usdaLabel,
    }];
  });
}

async function sourceResult(source: Omit<Source, 'status'>, key: string | undefined, search: (key: string) => Promise<Food[]>): Promise<{ source: Source; foods: Food[] }> {
  if (!key?.trim()) return { source: { ...source, status: 'not-configured' }, foods: [] };
  try {
    const foods = await search(key.trim());
    return { source: { ...source, status: 'ok' }, foods };
  } catch {
    return { source: { ...source, status: 'unavailable' }, foods: [] };
  }
}

export async function searchNutrition(request: Request) {
  const params = new URL(request.url).searchParams;
  const query = params.get('q')?.trim() ?? '';
  const source = params.get('source') ?? 'all';
  if (source !== 'all' && source !== 'taco') return Response.json({ error: 'Fonte inválida.' }, { status: 400 });
  if (query.length < 2 || query.length > 80) {
    return Response.json({ error: 'Digite de 2 a 80 caracteres para pesquisar.' }, { status: 400 });
  }
  const results = await Promise.all([
    sourceResult({ id: 'taco', label: tacoLabel }, process.env.TACO_RAPIDAPI_KEY, (key) => searchTaco(query, key)),
    ...(source === 'all' ? [sourceResult({ id: 'usda', label: usdaLabel }, process.env.USDA_FDC_API_KEY, (key) => searchUsda(query, key))] : []),
  ]);
  const sources = results.map(({ source }) => source);
  if (sources.every(({ status }) => status === 'not-configured')) {
    return Response.json({ sources, error: 'A busca de alimentos por nome ainda não foi configurada.' }, { status: 503 });
  }
  if (!sources.some(({ status }) => status === 'ok')) {
    return Response.json({ sources, error: 'As fontes nutricionais disponíveis não responderam. Tente novamente.' }, { status: 502 });
  }
  return Response.json({ sources, foods: results.flatMap(({ foods }) => foods) });
}
