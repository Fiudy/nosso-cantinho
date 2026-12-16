import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const worker = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
const origin = 'https://cantinho.test';

function fixture({clients = []} = {}) {
  const listeners = new Map();
  const shown = [], opened = [];
  const self = {
    location: {origin},
    addEventListener: (name, handler) => listeners.set(name, handler),
    registration: {showNotification: async (title, options) => shown.push({title, options})},
    clients: {matchAll: async () => clients, openWindow: async url => opened.push(url)},
  };
  runInNewContext(worker, {self, URL});
  async function dispatch(name, event) {
    let work;
    listeners.get(name)({...event, waitUntil: promise => {work = promise}});
    await work;
  }
  return {dispatch, shown, opened};
}

test('keeps separate manual sends and routes each category to its own page', async () => {
  const {dispatch, shown}=fixture();
  for (const [tag, url] of [['couple-water-a','/agua'],['couple-water-b','/agua'],['couple-miss-you-c','/casal']]) {
    await dispatch('push', {data: {json: () => ({title:'Nosso Cantinho', body:'Um carinho', tag, url})}});
  }
  assert.deepEqual(shown.map(x=>x.options.tag),['couple-water-a','couple-water-b','couple-miss-you-c']);
  assert.deepEqual(shown.map(x=>x.options.data.url),['/agua','/agua','/casal']);
  assert.ok(shown.every(x=>x.options.icon==='/icons/brief-192.png'));
});

test('untrusted, external or malformed click destinations fall back to the app', async () => {
  const {dispatch, opened}=fixture();
  for (const url of ['https://cantinho.test.other.test/casal','//other.test','http://[']) {
    await dispatch('notificationclick', {notification: {close(){},data:{url}}});
  }
  assert.deepEqual(opened, [origin+'/',origin+'/',origin+'/']);
});

test('ignores unrelated open clients and falls back to a new window when navigation fails', async () => {
  const visited=[];
  const same={url:origin+'/agua',focus:async()=>visited.push('focused'),navigate:async target=>{visited.push(target);return null}};
  const other={url:origin+'.other.test/',focus:async()=>visited.push('outside')};
  const {dispatch, opened}=fixture({clients:[other,same]});
  await dispatch('notificationclick',{notification:{close(){},data:{url:'/casal'}}});
  assert.deepEqual(visited,['focused',origin+'/casal']);
  assert.deepEqual(opened,[origin+'/casal']);
});
