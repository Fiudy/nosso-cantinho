export const MEAL_CATEGORIES = ['Café da manhã','Almoço','Jantar','Lanche','Sobremesa'] as const;
export type MealCategory = (typeof MEAL_CATEGORIES)[number];
export type CatalogFilter = MealCategory | 'Todas';
type RecipeSearchData = {
  title: string; tag: string; time: string; ingredients?: string[];
  id?: string; mealCategory?: MealCategory; prepMinutes?: number;
};

const normalize = (s: string) => s.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export function recipeCategory(recipe: RecipeSearchData) {
  return recipe.mealCategory ?? MEAL_CATEGORIES.find(category => recipe.tag === category);
}

export function catalogMatches(recipe: RecipeSearchData, query: string, category: CatalogFilter, quick: boolean) {
  if (category !== 'Todas' && recipeCategory(recipe) !== category) return false;
  const duration = recipe.prepMinutes ?? Number.parseInt(recipe.time,10);
  if (quick && (!Number.isFinite(duration) || duration <= 0 || duration > 20)) return false;
  const tokens = normalize(query).trim().split(/\s+/).filter(Boolean);
  const index = normalize([recipe.title,recipe.tag,...(recipe.ingredients??[])].join(' '));
  return tokens.every(term => index.includes(term));
}

export function dedupeExternalRecipes<T extends {id?:string;title:string}>(recipes: readonly T[]) {
  const titles = new Set<string>(), ids = new Set<string>();
  return recipes.filter((recipe) => {
    const title = normalize(recipe.title).trim();
    if ((recipe.id && ids.has(recipe.id)) || titles.has(title)) return false;
    titles.add(title);
    if (recipe.id) ids.add(recipe.id);
    return true;
  });
}

export function dailyRecipePicks<T extends RecipeSearchData>(recipes: readonly T[], date: Date, count = 4) {
  // Salvador midnight at 03:00 UTC. Incrementing one slot a day reaches every recipe in each bucket.
  const day = Math.floor((+date - 3 * 3_600_000) / 86_400_000);
  const groups = MEAL_CATEGORIES.map(category => recipes.filter(recipe => recipeCategory(recipe) === category)).filter(items => items.length);
  const selected = new Set<T>();
  for (let i = 0; i < Math.min(count, groups.length); i += 1) {
    const bucketIndex = (day + i) % groups.length;
    const bucket = groups[bucketIndex];
    selected.add(bucket[(day+bucketIndex*3) % bucket.length]);
  }
  if (selected.size < count && recipes.length) {
    for(let i=0;i<recipes.length&&selected.size<count;i+=1) selected.add(recipes[(day+i)%recipes.length]);
  }
  return Array.from(selected);
}

const fractions: Record<string, number> = {'¼':.25,'½':.5,'¾':.75,'⅓':1/3,'⅔':2/3,'⅛':.125,'⅜':.375,'⅝':.625,'⅞':.875};
const format = new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2});
export function scaledIngredient(ingredient: string, target: number, base: number) {
  if (target === base || target < 1 || base < 1) return ingredient;
  const match = /^(?:(\d+)\s+)?(\d+\s*\/\s*\d+|\d*[¼½¾⅓⅔⅛⅜⅝⅞]|\d+(?:[.,]\d+)?)\s+(.+)$/.exec(ingredient);
  if (!match || /^(?:a\s+\d|até\s+\d|[-–]\s*\d)/i.test(match[3])) return ingredient;
  const [, whole, quantity, rest] = match;
  let amount = Number(whole ?? 0);
  if (quantity.includes('/')) {
    const [a,b] = quantity.split('/').map(Number);
    if (!b) return ingredient;
    amount += a / b;
  } else if (/\D$/.test(quantity)) {
    amount += Number(quantity.slice(0,-1)) + fractions[quantity.slice(-1)];
  } else {
    if (whole) return ingredient;
    amount += Number(quantity.replace(',','.'));
  }
  return Number.isFinite(amount) && amount > 0 ? `${format.format(amount * target / base)} ${rest}` : ingredient;
}

export function mixRecipeCategories<T extends RecipeSearchData>(recipes: readonly T[]): T[] {
  const buckets = [...MEAL_CATEGORIES.map(category => recipes.filter(r => recipeCategory(r) === category)),
    recipes.filter(r => !recipeCategory(r))];
  const result: T[] = [];
  for (let i = 0, last = Math.max(...buckets.map(bucket => bucket.length)); i < last; i++) {
    for (const bucket of buckets) if (i < bucket.length) result.push(bucket[i]);
  }
  return result;
}
