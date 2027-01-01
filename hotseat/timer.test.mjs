import test from 'node:test';
import assert from 'node:assert/strict';
import {startTimer,remainingMs,pauseTimer,resumeTimer,formatTimer} from './timer.mjs';
test('deadline survives serialization and expires',()=>{
 const t=JSON.parse(JSON.stringify(startTimer(65,1000)));
 assert.equal(formatTimer(t,1000),'1:05');
 assert.equal(remainingMs(t,6000),60000);
 assert.equal(remainingMs(t,70000),0);
});
test('pause and resume preserve remaining time',()=>{
 const t=pauseTimer(startTimer(10,0),3000);
 assert.equal(remainingMs(t,90000),7000);
 assert.equal(remainingMs(resumeTimer(t,90000),92000),5000);
});
test('reject invalid durations',()=>{
 for(const n of [0,-1,NaN,Infinity])assert.throws(()=>startTimer(n));
});
