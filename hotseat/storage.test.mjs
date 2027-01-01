import {test} from "node:test";
import assert from "node:assert/strict";
import {createSaveStore} from "./storage.mjs";
function fixture() {
 const map = new Map();
 return createSaveStore({getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)});
}
test("save round trip and clear",()=>{
 const store=fixture();
 assert.equal(store.load(),null);
 const state={turn:2,players:["A","B"]};
 store.save(state);
 assert.deepEqual(store.load(),state);
 const backup=store.export();
 store.clear();
 assert.equal(store.load(),null);
 assert.deepEqual(store.import(backup),state);
});
test("invalid import preserves existing save",()=>{
 const store=fixture();
 store.save({turn:1});
 for(const raw of ["bad", "null", '{"version":2,"state":{}}','{"version":1,"state":[]}']){
  assert.throws(()=>store.import(raw));
  assert.deepEqual(store.load(),{turn:1});
 }
});
