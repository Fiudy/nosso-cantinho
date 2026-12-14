import assert from 'node:assert/strict';
import test from 'node:test';
import { nextEnabled, typeahead } from '../src/lib/select-interaction.ts';
const options = [{label:'Escolher',disabled:true},{label:'Almoço'},{label:'Café da manhã'},{label:'Caju'},{label:'Chás',disabled:true}];
test('navigation wraps and skips disabled entries', () => {
  assert.equal(nextEnabled(options, 3, 1), 1);
  assert.equal(nextEnabled(options, 1, -1), 3);
  assert.equal(nextEnabled(options, -1, 1), 1);
  assert.equal(nextEnabled([], -1, 1), -1);
});
test('typeahead searches in pt-BR accent-insensitively and cycles repeated prefixes', () => {
  assert.equal(typeahead(options, 'CAFE', 1), 2);
  assert.equal(typeahead(options, 'c', 2), 3);
  assert.equal(typeahead(options, 'c', 3), 2);
  assert.equal(typeahead(options, 'cafe', -2), 2);
  assert.equal(typeahead(options, 'cha', 3), -1);
});
