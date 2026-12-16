import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { youtubeVideoId, youtubeUrls, recipeVideo, recipeVideos } from '../src/lib/recipe-videos.ts';
import { briefRecipes } from '../src/lib/brief-recipes.ts';
import { recipeSlug } from '../src/lib/screens.ts';

test('parses the official video formats without copying query parameters', () => {
  const id = 'jNQXAC9IVRw';
  for (const url of [
    'https://www.youtube.com/watch?v='+id+'&t=20s',
    'https://youtu.be/'+id+'?si=tracking',
    'https://m.youtube.com/shorts/'+id,
    'https://www.youtube-nocookie.com/embed/'+id,
  ]) assert.equal(youtubeVideoId(url), id);
  assert.deepEqual(youtubeUrls(id), {
    watch: 'https://www.youtube.com/watch?v='+id,
    embed: 'https://www.youtube-nocookie.com/embed/'+id,
  });
});

test('rejects arbitrary URLs, credentials, invalid IDs and playlist or channel references', () => {
  for (const url of [
    'javascript:alert(1)', 'https://www.youtube.com.evil.test/watch?v=jNQXAC9IVRw',
    'https://www.youtube.com@evil.test/watch?v=jNQXAC9IVRw', 'https://me@youtu.be/jNQXAC9IVRw',
    'https://youtu.be/jNQXAC9IVRw/extra', 'https://www.youtube.com/playlist?list=jNQXAC9IVRw',
    'https://www.youtube.com/watch?v=abc', 'http://youtu.be/jNQXAC9IVRw',
  ]) assert.equal(youtubeVideoId(url), undefined, url);
  assert.equal(youtubeUrls('bad"/id'), undefined);
});

test('each curated video is attached to a catalog recipe and includes its title and channel', () => {
  const slugs = new Set(briefRecipes.map(({title}) => recipeSlug(title)));
  assert.equal(Object.keys(recipeVideos).length, slugs.size);
  assert.ok(briefRecipes.every(({title}) => recipeVideo(title)));
  for (const [slug, video] of Object.entries(recipeVideos)) {
    assert.ok(slugs.has(slug),slug);
    assert.ok(video.title?.trim() && video.channel?.trim(), slug);
    assert.ok(youtubeUrls(video.id), slug);
  }
  assert.equal(recipeVideo('Receita inexistente'), undefined);
  assert.equal(recipeVideo('__proto__'), undefined);
});

test('only loads the embedded player after a click and retains a direct link', () => {
  const source = readFileSync(new URL('../src/components/RecipeVideo.tsx', import.meta.url),'utf8');
  assert.match(source, /loaded\s*\?\s*<iframe/);
  assert.match(source, /referrerPolicy="strict-origin-when-cross-origin"/);
  assert.match(source, /href=\{urls\.watch\}/);
  assert.doesNotMatch(source, /autoplay/);
});
