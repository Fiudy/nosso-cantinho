import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('the layout loads the dedicated home motion sheet', () => {
  assert.match(source('src/app/layout.tsx'), /import '\.\/home-motion\.css';/);
});

test('home animation is scoped, opt-in and never starts from hidden content', () => {
  const css = source('src/app/home-motion.css');
  assert.match(css, /@media \(prefers-reduced-motion: no-preference\)/);
  assert.match(css, /\.nc-home-hero \.nc-hero-art/);
  assert.match(css, /\.nc-home-flow > \.nc-home-motion-beat/);
  assert.doesNotMatch(css, /opacity:\s*0(?:[;}\s])|visibility:\s*hidden|pointer-events:\s*none/);
  assert.match(css, /prefers-reduced-motion: reduce[\s\S]*transition:\s*none/);
});

test('the three main home sections receive independent motion hooks', () => {
  const view = source('src/components/Cantinho.tsx').split("tab === 'home' && <>")[1]?.split("tab === 'recipes'")[0] ?? '';
  assert.equal([...view.matchAll(/<section className="[^"]*nc-home-motion-beat/g)].length, 3);
  assert.match(view, /nc-hero nc-home-hero/);
  assert.match(view, /brief-body nc-home-flow/);
});
