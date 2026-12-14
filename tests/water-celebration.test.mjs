import assert from 'node:assert/strict';
import test from 'node:test';
import { waterCelebration } from '../src/lib/water-celebration.ts';

test('a failed write never triggers a celebration', () => {
  assert.equal(waterCelebration(false, 1750, 250, 2000), null);
});

test('every successful glass plays a kiss, even after reaching the goal', () => {
  for (const total of [0, 2000, 2300]) {
    assert.equal(waterCelebration(true, total, 250, 2000), 'glass');
  }
});

test('crossing or landing exactly on the goal plays one stronger celebration', () => {
  for (const amount of [250, 500]) {
    assert.equal(waterCelebration(true, 1750, amount, 2000), 'goal');
  }
});

test('unknown or outdated progress does not imply that the goal was reached', () => {
  assert.equal(waterCelebration(true, null, 250, 250), 'glass');
});
