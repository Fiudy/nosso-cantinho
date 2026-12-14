import assert from 'node:assert/strict';
import { test } from 'node:test';
import { authorizeFirebaseFood } from '../src/lib/backend/food-access.ts';
const token = (sub) => 'YQ.' + Buffer.from(JSON.stringify({sub})).toString('base64url') + '.YQ';
test('não aceita identidade sem consulta autorizada ao projeto', async () => {
  const attempt = 'Bearer ' + token('member123');
  const responseFor = status => async () => new Response(null, {status});
  assert.equal(await authorizeFirebaseFood(null,'demo-local',false,responseFor(200)),401);
  assert.equal(await authorizeFirebaseFood(attempt,'demo-local',false,responseFor(403)),403);
  assert.equal(await authorizeFirebaseFood(attempt,'demo-local',false,responseFor(404)),403);
  assert.equal(await authorizeFirebaseFood(attempt,'demo-local',false,responseFor(500)),503);
  assert.equal(await authorizeFirebaseFood('Bearer ' + token('../private'),'demo-local',false,responseFor(200)),401);
});
test('só aceita a resposta da consulta do próprio documento de acesso', async () => {
  const authorization = 'Bearer ' + token('member123');
  assert.equal(await authorizeFirebaseFood(authorization,'demo-local',false,async (input,init) => {
    assert.equal(String(input),'https://firestore.googleapis.com/v1/projects/demo-local/databases/(default)/documents/access/member123?mask.fieldPaths=name');
    assert.equal(init.headers.Authorization,authorization);
    assert.equal(init.redirect,'error');
    return new Response(null,{status:200});
  }),200);
  assert.equal(await authorizeFirebaseFood(authorization,'actual-project',true,async () => assert.fail('não deve acessar emulador com projeto real')),503);
});
