export type RecipeIngredient = string | { quantity: number; singular: string; plural: string };

const fractions = new Map([[0.125, '⅛'], [0.25, '¼'], [0.375, '⅜'], [0.5, '½'], [0.625, '⅝'], [0.75, '¾'], [0.875, '⅞']]);
const decimal = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });

export function ingredientForPortions(item: RecipeIngredient, base: number, portions: number) {
  if (typeof item === 'string') return item;
  const quantity = item.quantity * portions / base;
  const whole = Math.floor(quantity);
  const fraction = fractions.get(quantity - whole);
  const measure = fraction ? [whole || null, fraction].filter(Boolean).join(' ') : decimal.format(quantity);
  return measure + ' ' + (quantity <= 1 ? item.singular : item.plural);
}

const measure = (quantity: number, singular: string, plural = singular): RecipeIngredient => ({ quantity, singular, plural });

type CatalogRecipe = { title: string; time: string; tag: string; image: string; description: string; servings: number; ingredients: RecipeIngredient[]; steps: string[] };

export const briefRecipes: CatalogRecipe[] = [
  {
    title: 'Frango grelhado com quinoa e legumes', time: '25 min', tag: 'Equilibrada', servings: 2,
    image: '/assets/brief/chicken.webp', description: 'Frango dourado com quinoa soltinha, brócolis e tomatinhos.',
    ingredients: [measure(2, 'filé de frango', 'filés de frango'), measure(0.5, 'xícara de quinoa crua', 'xícaras de quinoa crua'), measure(1, 'xícara de brócolis', 'xícaras de brócolis'), measure(1, 'xícara de tomate-cereja', 'xícaras de tomate-cereja'), 'Azeite, limão, sal e pimenta a gosto'],
    steps: ['Lave a quinoa em uma peneira fina e cozinhe conforme a embalagem.', 'Tempere os filés com limão, sal e pimenta. Grelhe dos dois lados em uma frigideira com um fio de azeite até cozinhar por completo.', 'Cozinhe o brócolis no vapor até ficar macio e sirva com a quinoa, o frango e os tomatinhos cortados.'],
  },
  {
    title: 'Salmão grelhado com salada colorida', time: '20 min', tag: 'Equilibrada', servings: 2,
    image: '/assets/brief/salmon.webp', description: 'Um prato fresco e rápido para preparar a dois.',
    ingredients: [measure(2, 'filé de salmão', 'filés de salmão'), measure(2, 'xícara de folhas', 'xícaras de folhas'), measure(1, 'tomate', 'tomates'), measure(0.5, 'pepino', 'pepinos'), 'Azeite, limão, sal e pimenta a gosto'],
    steps: ['Lave as folhas e corte o tomate e o pepino. Reserve a salada.', 'Seque os filés, tempere com sal e pimenta e grelhe em uma frigideira com azeite. Se tiver pele, comece por esse lado. Vire e termine de cozinhar.', 'Tempere a salada com limão e azeite na hora de servir. Distribua nos pratos com o salmão.'],
  },
  {
    title: 'Bowl de lentilha com arroz integral', time: '30 min', tag: 'Vegetariana', servings: 2,
    image: '/assets/brief/lentils.webp', description: 'Lentilha, arroz integral e legumes em uma tigela. Use o arroz e a lentilha já cozidos.',
    ingredients: [measure(1, 'xícara de lentilha cozida', 'xícaras de lentilha cozida'), measure(1, 'xícara de arroz integral cozido', 'xícaras de arroz integral cozido'), measure(1, 'cenoura', 'cenouras'), measure(1, 'tomate', 'tomates'), 'Cheiro-verde, azeite, limão e sal a gosto'],
    steps: ['Aqueça a lentilha e o arroz.', 'Rale a cenoura, corte o tomate em cubos e pique o cheiro-verde.', 'Divida em tigelas e finalize com azeite, limão e sal.'],
  },
  {
    title: 'Omelete de legumes e queijo branco', time: '15 min', tag: 'Proteica', servings: 2,
    image: '/assets/brief/omelette.webp', description: 'Uma omelete macia, colorida e sem complicação.',
    ingredients: [measure(4, 'ovo', 'ovos'), measure(1, 'xícara de legumes picados', 'xícaras de legumes picados'), measure(60, 'g de queijo branco'), 'Azeite, sal e pimenta a gosto'],
    steps: ['Bata os ovos com sal e pimenta. Corte o queijo em cubos.', 'Refogue os legumes em azeite até ficarem macios. Abaixe o fogo e junte os ovos batidos e o queijo.', 'Tampe e cozinhe em fogo baixo até o centro firmar. Divida para servir.'],
  },
];
