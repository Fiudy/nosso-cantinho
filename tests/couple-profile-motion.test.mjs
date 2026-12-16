import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');

test('couple progress displays confirmed totals and no progress bar for an empty list', () => {
  const view = read('src/components/extra/FirebaseSpace.tsx').split('export function FirebaseProgress')[1];
  assert.match(view, /shoppingProgress\(shopping.rows\)/);
  assert.match(view, /purchases.total > 0 && <span className="nc-pair-progress" aria-hidden="true"/);
  assert.match(view, /\{purchases.checked\}\/\{purchases.total\}/);
});

test('onboarding moves only its decorative droplet when the estimate first becomes available', () => {
  const view = read('src/components/HydrationSetupForm.tsx');
  const css = read('src/app/couple-profile-motion.css');
  assert.match(view, /data-estimate-ready=\{estimate !== null\} aria-live="polite"/);
  assert.match(css, /prefers-reduced-motion: no-preference/);
  assert.match(css, /\.nc-setup-estimate\[data-estimate-ready="true"\] > svg/);
  assert.match(css, /\.nc-main-profile > \.brief-setting:focus-visible/);
});
