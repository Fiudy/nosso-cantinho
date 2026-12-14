import assert from 'node:assert/strict';
import { test } from 'node:test';
import { briefRecipes, ingredientForPortions } from '../src/lib/brief-recipes.ts';

test('as porções ajustam as medidas, sem alterar o que é a gosto', () => {
  const [frango, quinoa, , , tempero] = briefRecipes[0].ingredients;
  assert.equal(ingredientForPortions(frango, 2, 4), '4 filés de frango');
  assert.equal(ingredientForPortions(quinoa, 2, 1), '¼ xícara de quinoa crua');
  assert.equal(ingredientForPortions(quinoa, 2, 3), '¾ xícara de quinoa crua');
  assert.equal(ingredientForPortions(tempero, 2, 8), 'Azeite, limão, sal e pimenta a gosto');
});

test('o catálogo local declara o rendimento e não tem calorias fictícias', () => {
  for (const recipe of briefRecipes) {
    assert.equal(recipe.servings, 2);
    assert.ok(recipe.ingredients.length >= 4);
    assert.ok(recipe.steps.length >= 3);
    assert.equal('kcal' in recipe, false);
    assert.ok(recipe.ingredients.every(item => ingredientForPortions(item, recipe.servings, 2).trim()));
  }
});
