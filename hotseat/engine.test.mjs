import test from 'node:test';
import assert from 'node:assert/strict';
import {newSession,draw,resolve,validateCards} from './engine.mjs';
const cards=validateCards([{id:'a',title:'A',description:'A',points:3},{id:'b',title:'B',description:'B',points:2}]);
test('complete and skip advance turns without repeating cards',()=>{
 let s=newSession(['One','Two']);
 s=draw(s,cards,()=>0);
 assert.equal(s.activeCard,'a');
 assert.throws(()=>draw(s,cards));
 s=resolve(s,cards,'complete');
 assert.equal(s.players[0].score,3);
 assert.equal(s.turn,1);
 s=draw(s,cards,()=>0);
 assert.equal(s.activeCard,'b');
 s=resolve(s,cards,'skip');
 assert.equal(s.players[1].score,0);
 assert.equal(s.round,2);
 assert.equal(s.turn,0);
 assert.equal(draw(s,cards),s);
 assert.equal(s.history.length,2);
});
test('reject malformed cards and sessions',()=>{
 assert.throws(()=>newSession(['One']));
 assert.throws(()=>validateCards([cards[0],cards[0]]));
 assert.throws(()=>resolve(newSession(['One','Two']),cards,'complete'));
});
