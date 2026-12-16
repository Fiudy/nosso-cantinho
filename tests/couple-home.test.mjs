import test from 'node:test';
import assert from 'node:assert/strict';
import { coupleBack, coupleHref } from '../src/lib/couple-navigation.ts';

test('only known app screens can be used as origins', () => {
  assert.equal(coupleBack('agua'), '/agua');
  assert.equal(coupleBack('perfil'), '/perfil');
  assert.equal(coupleBack(null), '/');
  assert.equal(coupleBack('//other.example'), '/');
});
test('the partner shortcut preserves its origin', () => {
  assert.equal(coupleHref('inicio'), '/casal?de=inicio');
  assert.equal(coupleHref('agua'), '/casal?de=agua');
  assert.equal(coupleHref('perfil'), '/casal?de=perfil');
});
