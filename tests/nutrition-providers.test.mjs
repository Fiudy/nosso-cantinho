import assert from 'node:assert/strict';
import { test } from 'node:test';
import { searchNutrition as GET } from '../src/lib/food/search-nutrition.ts';

const search = (query) => GET(new Request('https://nosso-cantinho.test/api/nutrition/search?q=' + encodeURIComponent(query)), () => []);
function setKeys(t, taco, usda) {
  for (const [name, value] of [['TACO_RAPIDAPI_KEY', taco], ['USDA_FDC_API_KEY', usda]]) {
    const before = process.env[name];
    if (value === undefined) delete process.env[name]; else process.env[name] = value;
    t.after(() => { if (before === undefined) delete process.env[name]; else process.env[name] = before; });
  }
}

test('prefers live TACO to USDA after a local miss, preserving provenance and a confirmed zero', async (t) => {
  setKeys(t, 'taco-test', 'usda-test');
  const mock = t.mock.method(globalThis, 'fetch', async (input, options) => {
    const url = new URL(input);
    if (url.hostname === 'taco-api-br1.p.rapidapi.com') {
      assert.equal(url.pathname, '/foods');
      assert.equal(url.searchParams.get('q'), 'feijão');
      assert.equal(options.headers['X-RapidAPI-Key'], 'taco-test');
      assert.equal(options.headers['X-RapidAPI-Host'], url.hostname);
      assert.equal(options.redirect, 'error');
      return Response.json({ results: [{id: 4, description: 'Feijão, cozido', baseQty: 100, protein: 4.8, sodium: 0, calcium: null}] });
    }
    assert.equal(url.hostname, 'api.nal.usda.gov');
    assert.equal(url.searchParams.get('api_key'), 'usda-test');
    return Response.json({ foods: [{fdcId: 4, description: 'Beans', foodNutrients: [{nutrientName: 'Iron', value: 0, unitName: 'MG'}]}] });
  });
  const response = await search('feijão');
  assert.equal(response.status, 200);
  const data = await response.json();
  assert.equal(mock.mock.callCount(), 1);
  assert.deepEqual(data.sources.map(({id, status}) => [id, status]), [['taco', 'ok']]);
  assert.deepEqual(data.foods.map(({id}) => id), ['taco-4']);
  assert.equal(data.foods[0].basis, 'Por 100 g.');
  assert.deepEqual(data.foods[0].nutrients.map(({name, value}) => [name, value]), [['Proteína', 4.8], ['Sódio', 0]]);
  assert.equal(JSON.stringify(data).includes('taco-test'), false);
});

test('fails closed without keys, without requesting either provider', async (t) => {
  setKeys(t);
  const mock = t.mock.method(globalThis, 'fetch', async () => { throw new Error('unexpected'); });
  const response = await search('feijão');
  assert.equal(response.status, 503);
  assert.equal(mock.mock.callCount(), 0);
});

test('a failed provider is distinct from empty and does not hide the other', async (t) => {
  setKeys(t, 'taco-test', 'usda-test');
  t.mock.method(globalThis, 'fetch', async (input) => new URL(input).hostname === 'api.nal.usda.gov'
    ? Response.json({ foods: [] }) : Response.json({}, { status: 429 }));
  const response = await search('banana');
  assert.equal(response.status, 200);
  const data = await response.json();
  assert.deepEqual(data.foods, []);
  assert.deepEqual(data.sources.map(({status}) => status), ['unavailable', 'ok']);
});

test('malformed provider payload does not look like results or provider success', async (t) => {
  setKeys(t, 'taco-test');
  t.mock.method(globalThis, 'fetch', async () => Response.json({ items: [] }));
  const response = await search('banana');
  assert.equal(response.status, 502);
  const data = await response.json();
  assert.deepEqual(data.sources.map(({status}) => status), ['unavailable', 'not-configured']);
});

test('invalid search skips the quota even when keys are set', async (t) => {
  setKeys(t, 'taco-test', 'usda-test');
  const mock = t.mock.method(globalThis, 'fetch', async () => { throw new Error('unexpected'); });
  assert.equal((await search('a')).status, 400);
  assert.equal(mock.mock.callCount(), 0);
});

test('TACO-only browse spends no USDA quota and lists Brazilian foods only', async (t) => {
  setKeys(t, 'taco-test', 'usda-test');
  const mock = t.mock.method(globalThis, 'fetch', async (input) => {
    assert.equal(new URL(input).hostname, 'taco-api-br1.p.rapidapi.com');
    return Response.json({results:[{id:13,name:'Feijão, carioca, cozido'}]});
  });
  const response = await GET(new Request('https://nosso-cantinho.test/api/nutrition/search?q=feij%C3%A3o&source=taco'), () => []);
  assert.equal(response.status,200);
  const result = await response.json();
  assert.deepEqual(result.sources.map(({id})=>id),['taco']);
  assert.deepEqual(result.foods.map(({id})=>id),['taco-13']);
  assert.equal(mock.mock.callCount(),1);
});


test('USDA fallback excludes branded lookalikes and deduplicates normalized names', async (t) => {
  setKeys(t, 'taco-test', 'usda-test');
  t.mock.method(globalThis, 'fetch', async (input) => new URL(input).hostname === 'api.nal.usda.gov'
    ? Response.json({foods:[
      {fdcId:1,description:'BANANA',dataType:'Branded'},
      {fdcId:2,description:'Banana, raw',dataType:'SR Legacy'},
      {fdcId:3,description:'BANANA RAW',dataType:'Foundation'},
      {fdcId:4,description:'Banana, cooked',dataType:'SR Legacy'}
    ]}) : Response.json({}, { status: 429 }));
  const response = await search('banana');
  assert.deepEqual((await response.json()).foods.map(item=>item.id), ['usda-3','usda-4']);
});
