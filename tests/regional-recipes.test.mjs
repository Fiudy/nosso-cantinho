import assert from 'node:assert/strict';
import test from 'node:test';
import { regionalRecipes } from '../src/lib/regional-recipes.ts';
import { briefRecipes } from '../src/lib/brief-recipes.ts';
import { recipeSlug } from '../src/lib/screens.ts';
import { MEAL_CATEGORIES, mixRecipeCategories, recipeCategory, catalogMatches } from '../src/lib/recipe-catalog-ui.ts';

test('the existing 56 recipes are retained and 104 complete, unique recipes are added', () => {
  assert.equal(regionalRecipes.length, 104);
  assert.equal(briefRecipes.length, 160);
  assert.equal(new Set(briefRecipes.map(r => recipeSlug(r.title))).size, 160);
  for (const r of regionalRecipes) {
    assert.ok(MEAL_CATEGORIES.includes(r.tag), r.title);
    assert.ok(r.ingredients.length >= 4 && r.steps.length >= 3, r.title);
    assert.ok(r.ingredients.every(item => item.trim().length > 3), r.title);
    assert.ok(r.steps.every(step => step.trim().length >= 18), r.title);
    assert.equal(r.servings, 2);
    assert.ok(Number.isInteger(r.prepMinutes) && r.prepMinutes >= 5 && r.prepMinutes <= 240, r.title);
  }
});

test('the first page mixes all meal types and the existing time/ingredient filters work', () => {
  const mixed = mixRecipeCategories(briefRecipes);
  assert.equal(new Set(mixed).size, briefRecipes.length);
  assert.equal(mixed.length, 160);
  assert.deepEqual(new Set(mixed.slice(0,20).map(recipeCategory)), new Set(MEAL_CATEGORIES));
  assert.ok(mixed.some(recipe => catalogMatches(recipe, 'mandioca', 'Todas', true)));
  assert.ok(mixed.some(recipe => catalogMatches(recipe, '', 'Sobremesa', false)));
});

test('every one of the 160 recipes has a picture; 152 illustrations encode distinct dishes', async () => {
  const { recipeArtworkUrl } = await import('../src/lib/recipe-art.ts');
  const local = briefRecipes.filter(recipe => recipe.image.startsWith('category:'));
  const original = briefRecipes.filter(recipe => !recipe.image.startsWith('category:'));
  assert.equal(local.length, 152);
  assert.equal(original.length, 8);
  assert.ok(original.every(recipe => recipe.image.startsWith('atlas:') || recipe.image.startsWith('/assets/')));
  const data = local.map(recipeArtworkUrl);
  assert.equal(new Set(data).size, 152);
  for (const url of data) {
    assert.match(url, /^data:image\/svg\+xml;charset=utf-8,/);
    const svg = decodeURIComponent(url.slice(url.indexOf(',')+1));
    assert.match(svg, /^<svg[\s\S]*<\/svg>$/);
    assert.doesNotMatch(svg, /(?:<script|NaN|Infinity|undefined)/);
  }
});
