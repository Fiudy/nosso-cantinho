import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hydrationDay, startOfHydrationDay, moveHydrationDay } from '../src/lib/calendar.ts';

test('o dia de Salvador vira às 03:00 UTC, sem depender do fuso do aparelho', () => {
  assert.equal(hydrationDay(new Date('2026-12-14T02:59:59.999Z')), '2026-12-13');
  assert.equal(hydrationDay(new Date('2026-12-14T03:00:00Z')), '2026-12-14');
  const start = startOfHydrationDay(new Date('2027-01-01T02:30:00Z'));
  assert.equal(start.toISOString(), '2026-12-31T03:00:00.000Z');
  assert.equal(moveHydrationDay(start, 1).toISOString(), '2027-01-01T03:00:00.000Z');
});
