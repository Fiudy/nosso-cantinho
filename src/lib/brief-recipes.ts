import { everydayRecipes } from "./everyday-recipes.ts";
import { houseRecipes } from "./house-recipes.ts";
import { regionalRecipes } from "./regional-recipes.ts";
import type { MealCategory } from "./recipe-catalog-ui";

export const briefRecipes: { title:string; time:string; tag:string; kcal:number; image:string; description:string; ingredients:string[]; steps:string[]; mealCategory?:MealCategory; prepMinutes?:number; servings?:number }[] = [
  { title: 'Frango grelhado com quinoa e legumes', mealCategory: 'Almoço', time: '25 min', tag: 'Equilibrada', kcal: 0, image: '/assets/brief/chicken.webp', description: 'Frango dourado com quinoa soltinha, brócolis e tomatinhos.', ingredients: ['2 filés de frango', '½ xícara de quinoa crua', '1 xícara de brócolis', '1 xícara de tomate-cereja', 'Azeite, limão, sal e pimenta a gosto'], steps: ['Lave a quinoa e cozinhe conforme a embalagem.', 'Tempere e grelhe bem os filés dos dois lados.', 'Cozinhe o brócolis até ficar macio e sirva tudo com os tomatinhos.'] },
  { title: 'Salmão grelhado com salada colorida', mealCategory: 'Jantar', time: '20 min', tag: 'Equilibrada', kcal: 0, image: '/assets/brief/salmon.webp', description: 'Um prato fresco e rápido para preparar a dois.', ingredients: ['2 filés de salmão', 'Folhas, tomate e pepino', 'Azeite, limão, sal e pimenta a gosto'], steps: ['Lave e corte os legumes da salada.', 'Tempere os filés e grelhe até ficarem cozidos.', 'Sirva o salmão sobre a salada temperada.'] },
  { title: 'Bowl de lentilha com arroz integral', mealCategory: 'Almoço', time: '30 min', tag: 'Vegetariana', kcal: 0, image: '/assets/brief/lentils.webp', description: 'Lentilha, arroz integral e legumes em uma tigela.', ingredients: ['1 xícara de lentilha cozida', '1 xícara de arroz integral cozido', 'Cenoura, tomate e cheiro-verde'], steps: ['Aqueça a lentilha e o arroz.', 'Pique os legumes e misture com o cheiro-verde.', 'Monte duas tigelas e finalize com azeite e limão.'] },
  { title: 'Omelete de legumes e queijo branco', mealCategory: 'Jantar', time: '15 min', tag: 'Proteica', kcal: 0, image: '/assets/brief/omelette.webp', description: 'Uma omelete macia, colorida e sem complicação.', ingredients: ['4 ovos', '½ xícara de legumes picados', '60 g de queijo branco', 'Sal e pimenta a gosto'], steps: ['Bata os ovos e tempere.', 'Refogue os legumes, junte os ovos e o queijo.', 'Cozinhe em fogo baixo até firmar e divida em duas porções.'] },
];

briefRecipes.push(
  {
    title: 'Iogurte com banana, aveia e canela', mealCategory: 'Café da manhã', time: '5 min', tag: 'Café da manhã', kcal: 0, image: 'atlas:yogurt',
    description: 'Duas tigelas de iogurte cremoso com banana, aveia e um toque de canela. Dá para montar de manhã sem ligar o fogão.',
    ingredients: ['320 g de iogurte natural', '2 bananas', '4 colheres (sopa) de aveia em flocos', 'Canela a gosto', 'Mel a gosto (opcional)'],
    steps: ['Distribua o iogurte em duas tigelas.', 'Corte as bananas em rodelas e coloque sobre o iogurte.', 'Finalize com aveia e canela. Se quiser, regue com um fio de mel.'],
  },
  {
    title: 'Tapioca de queijo minas e tomate', mealCategory: 'Lanche', time: '15 min', tag: 'Lanche', kcal: 0, image: 'atlas:tapioca',
    description: 'Uma tapioca dourada de frigideira, recheada com queijo minas e tomate. Boa para lanche ou jantar rápido.',
    ingredients: ['120 g de goma hidratada de tapioca', '100 g de queijo minas frescal', '8 tomates-cereja', 'Orégano ou manjericão a gosto'],
    steps: ['Aqueça uma frigideira antiaderente em fogo médio. Peneire metade da goma, formando um disco fino.', 'Quando o disco firmar, cubra metade com queijo fatiado, tomate cortado e as ervas.', 'Dobre, aqueça por mais um minuto e repita com a outra metade da goma.'],
  },
  {
    title: 'Arroz integral, feijão preto e couve', mealCategory: 'Almoço', time: '20 min', tag: 'Vegetariana', kcal: 0, image: 'atlas:beans',
    description: 'Um prato brasileiro para dois, com couve ao alho e laranja fresca. O tempo considera o arroz e o feijão já cozidos.',
    ingredients: ['1½ xícara de arroz integral cozido', '1½ xícara de feijão preto cozido', '4 folhas de couve', '1 dente de alho', '1 laranja', 'Azeite e sal a gosto'],
    steps: ['Aqueça o arroz e o feijão em panelas separadas.', 'Fatie a couve fininha. Refogue o alho em azeite, acrescente a couve e mexa até murchar.', 'Divida os três preparos em dois pratos e sirva com a laranja em rodelas ou gomos.'],
  },
  {
    title: 'Tilápia assada com abóbora e abobrinha', mealCategory: 'Jantar', time: '35 min', tag: 'Proteica', kcal: 0, image: 'atlas:tilapia',
    description: 'Um jantar de assadeira com tilápia ao limão, abóbora dourada e abobrinha macia.',
    ingredients: ['2 filés de tilápia', '300 g de abóbora em cubos pequenos', '1 abobrinha em meias-luas', '1 limão', '1 colher (sopa) de azeite', 'Sal, pimenta e ervas a gosto'],
    steps: ['Aqueça o forno a 220 °C. Tempere a abóbora com parte do azeite e asse por 15 minutos.', 'Junte a abobrinha e acomode os filés temperados com limão, azeite, sal e pimenta.', 'Asse por mais 10 a 15 minutos, até a tilápia ficar opaca e se desfazer em lascas com o garfo. Sirva com limão.'],
  },
);

briefRecipes.push(...houseRecipes, ...regionalRecipes);
briefRecipes.unshift(...everydayRecipes);
