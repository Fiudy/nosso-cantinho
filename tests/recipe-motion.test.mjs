import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const view = read('src/components/Cantinho.tsx');

test('the shared catalog and favorites list stage only the first four visible entries', () => {
  assert.match(view, /brief-list nc-recipe-library nc-recipe-motion/);
  const css = read('src/app/recipe-motion.css');
  assert.match(css, /@media \(prefers-reduced-motion: no-preference\)/);
  assert.match(css, /\.nc-recipe-motion > article:nth-child\(-n\+4\)/);
  assert.match(css, /article:focus-within\s*\{ animation: none; \}/);
  assert.doesNotMatch(css, /opacity:\s*0(?:[;}\s])|visibility:\s*hidden|pointer-events:\s*none/);
});

test('all three detail tabs animate their own content rather than moving focused tab controls', () => {
  const detail = view.slice(view.indexOf("detailTab === 'Resumo'"), view.indexOf('brief-detail-cta'));
  assert.equal([...detail.matchAll(/className="brief-detail-copy nc-recipe-panel/g)].length, 3);
  assert.doesNotMatch(view, /className="brief-pills nc-recipe-panel/);
});
