import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readProduct as GET } from '../src/lib/food/read-product.ts';

const responseFor = async (t, status, body, barcode = '3017620422003') => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json(body, { status }));
  const response = await GET(new Request('https://nosso-cantinho.test'), { params: Promise.resolve({ barcode }) });
  return { response, body: await response.json(), fetch };
};

test('normalizes a valid v3 product and valid zero values', async (t) => {
  const { response, body, fetch } = await responseFor(t, 200, { status: 'success', product: { product_name: 'Produto X', nutriments: { salt_100g: 0 } } });
  assert.equal(response.status, 200);
  assert.equal(body.source, 'Open Food Facts');
  assert.equal(body.name, 'Produto X');
  assert.equal(body.nutrition.salt_100g, 0);
  assert.match(String(fetch.mock.calls[0].arguments[0]), /\/api\/v3\/product\/3017620422003\.json/);
});

test('a v3 success with warnings can have a useful result', async (t) => {
  const { response } = await responseFor(t, 200, { status: 'success_with_warnings', product: { brands: 'Marca X' } });
  assert.equal(response.status, 200);
});

test('a missing product is 404, not an upstream outage', async (t) => {
  const { response } = await responseFor(t, 404, { status: 'failure' });
  assert.equal(response.status, 404);
});

test('upstream and unexpected envelope failures are 502, not a missing product', async (t) => {
  const { response: response1 } = await responseFor(t, 429, {});
  assert.equal(response1.status, 502);
  t.mock.restoreAll();
  const { response: response2 } = await responseFor(t, 200, { status: 'success' });
  assert.equal(response2.status, 502);
});

test('invalid barcode never calls the provider', async (t) => {
  const { response, fetch } = await responseFor(t, 200, {}, 'garbage');
  assert.equal(response.status, 400);
  assert.equal(fetch.mock.callCount(), 0);
});
