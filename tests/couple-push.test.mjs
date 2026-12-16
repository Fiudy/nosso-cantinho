import test from 'node:test';
import assert from 'node:assert/strict';
import { otherMember, validateDevice, safeEndpoint, remainingCooldown, COUPLE_PUSH_PAYLOAD } from '../src/lib/couple-push-policy.ts';

test('only a member of an actual pair can target the other member', () => {
  const pair={owner:'gui',partner:'ana'};
  assert.equal(otherMember('gui',pair),'ana');
  assert.equal(otherMember('ana',pair),'gui');
  assert.equal(otherMember('unknown',pair),null);
  assert.equal(otherMember('gui',{owner:'gui',partner:null}),null);
  assert.equal(otherMember('gui',{owner:'gui',partner:'gui'}),null);
});

test('push destinations must be known browser push providers over normal HTTPS', () => {
  for(const host of ['web.push.apple.com','fcm.googleapis.com','updates.push.services.mozilla.com']) {
    assert.equal(safeEndpoint('https://'+host+'/push/abc'),true);
  }
  for(const value of [
    'https://127.0.0.1/private','http://fcm.googleapis.com/x','https://fcm.googleapis.com:3000/x',
    'https://fcm.googleapis.com.evil.example/x','https://user@fcm.googleapis.com/x','https://fcm.googleapis.com/',
  ]) assert.equal(safeEndpoint(value),false);
});

test('device identity contains only a correctly shaped public key and auth bytes', () => {
  const endpoint='https://fcm.googleapis.com/fcm/send/example';
  const p256dh=Buffer.concat([Buffer.from([4]),Buffer.alloc(64,7)]).toString('base64url');
  const auth=Buffer.alloc(16,1).toString('base64url');
  assert.deepEqual(validateDevice({endpoint,keys:{p256dh,auth},uid:'not-from-payload'}),{endpoint,keys:{p256dh,auth}});
  assert.equal(validateDevice({endpoint,keys:{p256dh,auth:'short'}}),null);
});

test('manual reminders have an hour cooldown and never include hydration or account details', () => {
  const now=5000000;
  assert.equal(remainingCooldown(null,now),0);
  assert.equal(remainingCooldown(now,now),3600);
  assert.equal(remainingCooldown(now-3599500,now),1);
  assert.equal(remainingCooldown(now-3600000,now),0);
  assert.equal(COUPLE_PUSH_PAYLOAD.url,'/agua');
  assert.deepEqual(Object.keys(COUPLE_PUSH_PAYLOAD).sort(),['body','tag','title','url']);
});
