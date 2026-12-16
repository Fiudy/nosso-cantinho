import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { recipePhotos, recipePhoto } from '../src/lib/recipe-photos.ts';
import { briefRecipes } from '../src/lib/brief-recipes.ts';
import { recipeSlug } from '../src/lib/screens.ts';

test('every real recipe photo is a local verified file with attribution and no unmatched recipe', () => {
  const slugs = new Set(briefRecipes.map(r => recipeSlug(r.title)));
  assert.ok(Object.keys(recipePhotos).length >= 85);
  for (const [slug,p] of Object.entries(recipePhotos)) {
    assert.ok(slugs.has(slug), slug);
    assert.equal(p.image, `/assets/recipes/photos/${slug}.webp`);
    assert.match(p.source, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    assert.match(p.licenseUrl, /^https:\/\/(?:creativecommons\.org|commons\.wikimedia\.org)\//);
    assert.ok(p.author && p.work && p.license, slug);
    const asset = readFileSync(new URL('../public' + p.image,import.meta.url));
    assert.ok(asset.length > 2048 && asset.length < 140000,slug);
    assert.equal(asset.toString('ascii',8,12),'WEBP',slug);
  }
  assert.equal(recipePhoto('Não existe'),undefined);
  assert.match(recipePhoto("Creme gelado de manga com maracujá")?.referenceNote ?? "", /manga/i);
});
