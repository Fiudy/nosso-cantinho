import assert from 'node:assert/strict';
import {test} from 'node:test';
import {inferRecipeArtwork, makeRecipeArtwork, recipeArtworkUrl} from '../src/lib/recipe-art.ts';

test('illustrations use the dish format, actual ingredient silhouettes and no printed title',()=>{
  const drink={title:'Vitamina de banana',ingredients:['2 bananas','1 xícara de leite']};
  const fish={title:'Moqueca de pescada',ingredients:['300 g de peixe','2 tomates']};
  assert.equal(inferRecipeArtwork(drink).format,'glass');
  assert.equal(inferRecipeArtwork(fish).format,'plate');
  assert.equal(inferRecipeArtwork(fish).refs[0].shape,'fish');
  assert.ok(inferRecipeArtwork(drink).refs.some(item=>item.shape==='banana'));
  assert.ok(!makeRecipeArtwork(drink).includes('Vitamina'));
});
test('inline SVG is deterministic, unique by title and cannot interpolate title markup',()=>{
  const malicious={title:'<script>alert(1)</script>',ingredients:['feijão']};
  assert.equal(makeRecipeArtwork(malicious),makeRecipeArtwork(malicious));
  assert.notEqual(makeRecipeArtwork(malicious),makeRecipeArtwork({...malicious,title:'Feijão 2'}));
  const url=recipeArtworkUrl(malicious);
  assert.ok(url.startsWith('data:image/svg+xml;charset=utf-8,'));
  const decoded=decodeURIComponent(url.split(',')[1]);
  assert.ok(decoded.startsWith('<svg')&&decoded.endsWith('</svg>'));
  assert.doesNotMatch(decoded,/<script|NaN|undefined|Infinity|https?:\/\/(?!www\.w3\.org)/);
});
