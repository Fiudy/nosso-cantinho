import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hydrationEstimate, parseWeightGrams, validHydrationSetup } from '../src/lib/hydration-setup.ts';
test('aceita decimal brasileiro e calcula uma estimativa arredondada pelo peso', () => {
  assert.equal(parseWeightGrams('70,5'), 70500);
  assert.equal(parseWeightGrams('70.50'), 70500);
  assert.equal(parseWeightGrams(''), null);
  assert.equal(parseWeightGrams('7e1'), null);
  assert.equal(hydrationEstimate(70000), 2450);
  assert.equal(hydrationEstimate(70500), 2475);
  assert.equal(hydrationEstimate(150000), null);
});
test('exige medidas plausíveis e uma meta explícita', () => {
  const profile = {weightGrams:70000,heightCm:170,goalMl:2450};
  assert.equal(validHydrationSetup(profile), true);
  for (const change of [{heightCm:2500},{weightGrams:70},{goalMl:100},{goalMl:2450.5},{heightCm:undefined}]) {
    assert.equal(validHydrationSetup({...profile,...change}), false);
  }
});
