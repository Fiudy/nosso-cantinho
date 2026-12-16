import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { decideAccess } from '../src/lib/private-launch.ts';

test('only a successful read grants or confirms missing access', async () => {
  assert.equal(await decideAccess(async () => true), 'granted');
  assert.equal(await decideAccess(async () => false), 'missing');
  for (const code of ['unavailable', 'deadline-exceeded', 'permission-denied']) {
    assert.equal(await decideAccess(async () => { throw Object.assign(new Error(), {code}); }), 'unavailable');
  }
});

test('private launch has a visible bundle fallback and does not cache session or account data', () => {
  const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
  assert.match(read('src/components/AppRouteShell.tsx'), /loading:.*PrivateLaunchStatus/);
  assert.match(read('src/components/PrivateCantinho.tsx'), /access.state === 'unavailable'.*PrivateLaunchStatus/);
  assert.match(read('src/lib/backend/auth.ts'), /decideAccess\(async \(\) => \(await getDocFromServer/);
  assert.doesNotMatch(read('public/sw.js'), /addEventListener\(['"]fetch|\bcaches\./);
});
