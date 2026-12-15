import assert from 'node:assert/strict';
import test from 'node:test';
import { regionalRecipes } from '../src/lib/regional-recipes.ts';
import { briefRecipes } from '../src/lib/brief-recipes.ts';
import { recipeSlug } from '../src/lib/screens.ts';
import { MEAL_CATEGORIES, mixRecipeCategories, recipeCategory, catalogMatches } from '../src/lib/recipe-catalog-ui.ts';

test('the existing 56 recipes are retained and 104 complete, unique recipes are added', () => {
  assert.equal(regionalRecipes.length, 104);
  assert.ok(briefRecipes.length >= 178);
  assert.equal(new Set(briefRecipes.map(r => recipeSlug(r.title))).size, briefRecipes.length);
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
  assert.equal(mixed.length, briefRecipes.length);
  assert.deepEqual(new Set(mixed.slice(0,20).map(recipeCategory)), new Set(MEAL_CATEGORIES));
  assert.ok(mixed.some(recipe => catalogMatches(recipe, 'mandioca', 'Todas', true)));
  assert.ok(mixed.some(recipe => catalogMatches(recipe, '', 'Sobremesa', false)));
});

test('all local recipes have a picture; generated illustrations encode distinct dishes', async () => {
  const { recipeArtworkUrl } = await import('../src/lib/recipe-art.ts');
  const local = briefRecipes.filter(recipe => recipe.image.startsWith('category:'));
  const original = briefRecipes.filter(recipe => !recipe.image.startsWith('category:'));
  assert.equal(local.length, briefRecipes.length - 8);
  assert.equal(original.length, 8);
  assert.ok(original.every(recipe => recipe.image.startsWith('atlas:') || recipe.image.startsWith('/assets/')));
  const data = local.map(recipeArtworkUrl);
  assert.equal(new Set(data).size, local.length);
  for (const url of data) {
    assert.match(url, /^data:image\/svg\+xml;charset=utf-8,/);
    const svg = decodeURIComponent(url.slice(url.indexOf(',')+1));
    assert.match(svg, /^<svg[\s\S]*<\/svg>$/);
    assert.doesNotMatch(svg, /(?:<script|NaN|Infinity|undefined)/);
  }
});

test('everyday batch has five meal types, two servings and quick pantry options on the first page', async () => {
  const { everydayRecipes } = await import('../src/lib/everyday-recipes.ts');
  assert.equal(everydayRecipes.length, 18);
  assert.deepEqual(new Set(everydayRecipes.map(recipeCategory)), new Set(MEAL_CATEGORIES));
  assert.ok(everydayRecipes.every(recipe => recipe.servings === 2 && recipe.ingredients.length >= 3 && recipe.steps.length >= 3));
  const firstPage = mixRecipeCategories(briefRecipes).slice(0,20);
  assert.ok(firstPage.some(recipe => recipe.title === 'Arroz e feijão caseiro'));
  assert.ok(firstPage.some(recipe => recipe.title === 'Sardinha acebolada com tomate' && catalogMatches(recipe, 'sardinha', 'Almoço', true)));
});
