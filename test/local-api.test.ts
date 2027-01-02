import {test} from "node:test";
import assert from "node:assert/strict";
import {createLocalApi} from "../client/src/lib/localApi";
import {localDefaults} from "../client/src/lib/localDefaults";

function memoryStorage(): Storage {
  const values = new Map<string,string>();
  return {
    get length(){return values.size;},
    clear(){values.clear();},
    getItem(key){return values.get(key) ?? null;},
    key(index){return Array.from(values.keys())[index] ?? null;},
    removeItem(key){values.delete(key);},
    setItem(key,value){values.set(key,String(value));}
  };
}
test("local setup, persistence, reset and save restoration", async () => {
  const storage = memoryStorage();
  let api = createLocalApi(storage,localDefaults);
  const post = (path:string,body:unknown={}) => api(path,{method:"POST",body:JSON.stringify(body)});
  assert.equal((await (await api("/api/state")).json()).phase,"setup");
  assert.equal((await post("/api/state",{wifeName:"Player A"})).status,200);
  api = createLocalApi(storage,localDefaults);
  assert.equal((await (await api("/api/state")).json()).wifeName,"Player A");
  const {saveCode} = await (await post("/api/save")).json();
  assert.match(saveCode,/^[A-F0-9]{8}$/);
  await post("/api/state/reset");
  assert.equal((await (await api("/api/state")).json()).wifeName,"");
  assert.equal((await (await post("/api/load",{saveCode})).json()).state.wifeName,"Player A");
});
test("invalid updates and unsupported routes return explicit errors", async () => {
  const api = createLocalApi(memoryStorage(),localDefaults);
  assert.equal((await api("/api/state",{method:"POST",body:'{"phase":"invalid"}'})).status,400);
  assert.equal((await api("/api/state",{method:"POST",body:"{"})).status,400);
  assert.equal((await api("/api/unknown")).status,501);
  assert.equal((await api("/api/load",{method:"POST",body:'{"saveCode":"FFFFFFFF"}'})).status,404);
});

test("local category catalog supports four distinct selections", async () => {
  const api = createLocalApi(memoryStorage(), localDefaults);
  const response = await api("/api/categories");
  assert.equal(response.status, 200);
  const categories = await response.json();
  assert.ok(Array.isArray(categories));
  assert.ok(categories.every((category: unknown) => typeof category === "string"));
  assert.ok(new Set(categories).size >= 4);
  assert.equal(new Set(categories).size, categories.length);
});

test("local card catalog and draws maintain persistent rule and task progression", async () => {
  const storage=memoryStorage();
  const local=createLocalApi(storage,localDefaults);
  const catalogResponse=await local("/api/items");
  assert.equal(catalogResponse.status,200);
  const catalog=await catalogResponse.json();
  assert.ok(catalog.length>0);
  const categories=await (await local("/api/categories")).json();
  const chosen=categories.find((category:string)=>catalog.some((card:any)=>
    (card.categories?.length ? card.categories : [card.category]).includes(category)));
  assert.ok(chosen);
  const post=(url:string,body:any)=>local(url,{method:"POST",body:JSON.stringify(body)});
  await post("/api/state",{phase:"playing",selectedCategories:[chosen],categoryWeights:{[chosen]:1}});
  const itemResponse=await local("/api/draw/"+encodeURIComponent(chosen));
  assert.equal(itemResponse.status,200);
  const item=await itemResponse.json();
  assert.ok(catalog.some((candidate:any)=>candidate.id===item.id));
  const stateAfter=(await (await local("/api/state")).json());
  assert.ok(stateAfter.completedItemIds.includes(item.id));
  assert.equal(stateAfter.lastType,item.type);
  if(item.type==="rule") {
    assert.ok(stateAfter.activeRules.some((rule:any)=>rule.id===item.id));
    const failed=await post("/api/rules/fail",{ruleId:item.id});
    assert.equal(failed.status,200);
    assert.ok((await failed.json()).itemRatings.some((rating:any)=>rating.itemId===item.id));
  } else {
    const completed=await post("/api/task/complete",{taskId:item.id,wifeInput:"pass",category:item.category});
    assert.equal(completed.status,200);
    const result=await completed.json();
    assert.ok(result.state.itemRatings.some((rating:any)=>rating.itemId===item.id));
    assert.equal(result.state.itemRatings.at(-1).source,"task");
    assert.equal((await post("/api/task/complete",{taskId:item.id,wifeInput:"pass",category:item.category})).status,409);
  }
  assert.ok((await (await createLocalApi(storage,localDefaults)("/api/state")).json()).completedItemIds.includes(item.id));
});
