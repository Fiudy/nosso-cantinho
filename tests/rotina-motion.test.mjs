import test from 'node:test';
import assert from 'node:assert/strict';
import { meterRatio, dayDirection, savedOnDay, shoppingProgress } from '../src/lib/rotina-motion.ts';

test('meters clamp excess and never divide by zero',()=>{
  assert.equal(meterRatio(null,2000),0);
  assert.equal(meterRatio(2540,2000),1);
  assert.equal(meterRatio(1750,2000),.875);
  assert.equal(meterRatio(60,0),0);
});
test('meal change respects calendar chronology',()=>{
  assert.equal(dayDirection('','2026-12-15'),'still');
  assert.equal(dayDirection('2026-12-15','2026-12-14'),'back');
  assert.equal(dayDirection('2026-12-15','2026-12-16'),'forward');
});
test('water writes and snapshots that cross midnight do not celebrate yesterday’s goal',()=>{
  assert.equal(savedOnDay(true,20,21),false);
  assert.equal(savedOnDay(true,21,21),true);
  assert.equal(savedOnDay(false,21,21),false);
});
test('shopping progress counts all confirmed rows',()=>{
  assert.deepEqual(shoppingProgress([{checked:true},{checked:false}]),{checked:1,total:2,ratio:.5});
  assert.deepEqual(shoppingProgress([]),{checked:0,total:0,ratio:0});
});
