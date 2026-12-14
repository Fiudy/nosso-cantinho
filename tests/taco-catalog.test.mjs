import assert from 'node:assert/strict';
import { test } from 'node:test';
import { searchCatalog, catalog, catalogStats } from '../src/lib/food/taco-catalog.ts';
import { searchNutrition } from '../src/lib/food/search-nutrition.ts';

test('official dataset contains unique IDs and differentiates varieties and preparation', () => {
  assert.deepEqual({...catalogStats()}, { foods:597, categories:15 });
  const fruit = searchCatalog('banana prata');
  assert.equal(fruit.length,1);
  assert.equal(fruit[0].name,'Banana, prata, crua');
  assert.equal(fruit[0].nutrients.find(n=>n.name==='Energia').value,98);
  const rice = searchCatalog('arroz integral');
  assert.ok(rice.some(row => row.name.includes('cru')));
  assert.ok(rice.some(row => row.name.includes('cozido')));
  assert.deepEqual(catalog({terms:"' OR 1=1 --"}), []);
  assert.ok(catalog({ranking:'protein'}).length > 0);
  assert.ok(catalog({category:'Frutas e derivados'}).every(row => row.category==='Frutas e derivados'));
});

test('catalog uses real database first and does not call provider for banana', async t => {
  const spy = t.mock.method(globalThis,'fetch',async()=>{throw new Error('should stay local')});
  const response = await searchNutrition(new Request('https://nosso-cantinho.test/api/nutrition/search?q=banana'));
  const result = await response.json();
  assert.equal(response.status,200);
  assert.ok(result.foods.length > 2);
  assert.equal(new Set(result.foods.map(f=>f.name)).size,result.foods.length);
  assert.match(result.foods[0].source,/UNICAMP/);
  assert.equal(spy.mock.callCount(),0);
});

test('catalog exposes category browsing, exact details, portions, and honest meal totals', async () => {
  const { browseCatalog, calculateCatalogMeal } = await import('../src/lib/food/catalog-api.ts');
  const url = 'https://nosso-cantinho.test/api/nutrition/catalog';
  const call = async query => browseCatalog(new Request(url+'?'+query)).json();
  assert.equal((await call('view=categories')).categories.length,15);
  assert.equal((await call('view=portion&id=182&grams=50')).food.nutrients[0].value,49);
  assert.equal(browseCatalog(new Request(url+'?view=portion&id=182&grams=0')).status,400);
  assert.equal((await call('view=ranking&by=fiber')).foods.length,10);
  const meal = await calculateCatalogMeal(new Request(url,{method:'POST',body:JSON.stringify({items:[{id:182,grams:50},{id:1,grams:100}]})}));
  const data = await meal.json();
  assert.equal(meal.status,200);
  assert.equal(data.nutrients[0].value,173);
  assert.equal(data.nutrients[0].complete,true);
});
