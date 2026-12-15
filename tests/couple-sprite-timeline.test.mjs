import assert from 'node:assert/strict';
import { test } from 'node:test';
import { coupleTimeline, coupleFrameAt } from '../src/lib/couple-sprite-timeline.ts';

test('a water entry starts with a toast, shows the kiss and finishes with a smile', () => {
  const timeline = coupleTimeline('glass');
  assert.equal(coupleFrameAt(timeline,0),'toast');
  assert.equal(coupleFrameAt(timeline,680),'kiss');
  const end = timeline.reduce((sum, frame)=>sum+frame.duration,0);
  assert.ok(end <= 1600);
  assert.equal(coupleFrameAt(timeline,end-1),'settle');
  assert.equal(coupleFrameAt(timeline,end),null);
});

test('the goal celebration adds a jump and two actual kiss poses', () => {
  const timeline = coupleTimeline('goal');
  for (const pose of ['jump','kiss','embrace']) assert.ok(timeline.some(frame=>frame.pose===pose));
  assert.equal(coupleFrameAt(timeline,3000),null);
});

test('a non-water reward is not a water toast; reduced motion always shows one pose', () => {
  const timeline = coupleTimeline('action');
  assert.ok(!timeline.some(frame=>frame.pose==='toast'));
  assert.equal(coupleFrameAt(timeline,0,true),'embrace');
  assert.equal(coupleFrameAt(timeline,1600,true),'embrace');
  assert.equal(coupleFrameAt(timeline,2200,true),null);
});
