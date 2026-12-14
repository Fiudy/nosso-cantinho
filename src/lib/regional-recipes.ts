import { collection } from './house-recipes.ts';
import cafe from './receitas-regionais/cafe.ts';
import almoco from './receitas-regionais/almoco.ts';
import jantar from './receitas-regionais/jantar.ts';
import lanche from './receitas-regionais/lanche.ts';
import sobremesa from './receitas-regionais/sobremesa.ts';

export const regionalRecipes = [
  ...collection('Café da manhã', cafe),
  ...collection('Almoço', almoco),
  ...collection('Jantar', jantar),
  ...collection('Lanche', lanche),
  ...collection('Sobremesa', sobremesa),
];
