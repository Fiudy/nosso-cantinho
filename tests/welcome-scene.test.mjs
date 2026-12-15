import test from 'node:test';
import assert from 'node:assert/strict';
import { welcomeName, welcomePoseAt, WELCOME_DURATION_MS, welcomeRedirectDelay } from '../src/lib/welcome-scene.ts';

test('the greeting respects compound names and does not guess a name from an email', () => {
  assert.equal(welcomeName('  Ana   Bia Oliveira '), 'Ana Bia');
  assert.equal(welcomeName('Guilherme Carvalho'), 'Guilherme');
  assert.equal(welcomeName(''), '');
  assert.equal(welcomeName('conta@cantinho.com'), '');
});

test('the introductory sprites approach, kiss, and settle into an embrace', () => {
  assert.equal(welcomePoseAt(0), 'ready');
  assert.equal(welcomePoseAt(599), 'approach');
  assert.equal(welcomePoseAt(650), 'kiss');
  assert.equal(welcomePoseAt(1100), 'hug');
  assert.equal(welcomePoseAt(WELCOME_DURATION_MS), 'embrace');
});

test('reduced motion is a stable still and automatic navigation never interrupts interaction', () => {
  assert.equal(welcomePoseAt(350, true), 'embrace');
  assert.equal(welcomeRedirectDelay(true, false), null);
  assert.equal(welcomeRedirectDelay(false, true), null);
  assert.ok(welcomeRedirectDelay(false, false) > WELCOME_DURATION_MS);
});
