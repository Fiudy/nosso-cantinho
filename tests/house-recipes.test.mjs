import assert from 'node:assert/strict';
import test from 'node:test';
import { houseRecipes } from '../src/lib/house-recipes.ts';
import { recipeSlug } from '../src/lib/screens.ts';

test('48 complete original recipes across the five meal types', () => {
  const topics = new Map([['Café da manhã',10],['Almoço',10],['Jantar',10],['Lanche',10],['Sobremesa',8]]);
  assert.equal(houseRecipes.length, 48);
  for (const [tag, count] of topics) assert.equal(houseRecipes.filter(recipe => recipe.tag === tag).length, count, tag);
  assert.equal(new Set(houseRecipes.map(recipe => recipeSlug(recipe.title))).size, houseRecipes.length);
  for (const r of houseRecipes) {
    assert.match(r.image, /^category:(cafe|almoco|jantar|lanche|sobremesa)$/);
    assert.equal(r.servings, 2);
    assert.equal(r.kcal, 0); // Zero is the existing internal "not calculated" sentinel, never a displayed value.
    assert.equal(r.time, r.prepMinutes + ' min');
    assert.ok(Number.isInteger(r.prepMinutes) && r.prepMinutes >= 5 && r.prepMinutes <= 180, r.title);
    assert.ok(r.description.length > 30 && r.ingredients.length >= 4 && r.steps.length >= 3, r.title);
    assert.ok(r.steps.every(step => step.length > 18), r.title);
  }
});
