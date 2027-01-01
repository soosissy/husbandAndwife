import {test} from "node:test";
import assert from "node:assert/strict";
import {createLocalTransport} from "./transport.mjs";
const request=createLocalTransport([
 {method:"GET",path:"/api/example/:id",handle:({params,query})=>({id:params.id,q:query.get("q")})},
 {method:"POST",path:"/api/example",handle:({body})=>body},
 {method:"GET",path:"/api/error",handle:()=>{throw new Error("example error")}}
]);
test("route parameters and query",async()=>{
 const res=await request("/api/example/a%20b?q=2");
 assert.deepEqual(await res.json(),{id:"a b",q:"2"});
});
test("JSON request body",async()=>{
 const res=await request("/api/example",{method:"POST",body:'{"value":3}'});
 assert.deepEqual(await res.json(),{value:3});
});
test("unsupported routes never use network",async()=>{
 assert.equal((await request("/api/missing")).status,501);
});
test("handler and JSON failures",async()=>{
 assert.equal((await request("/api/error")).status,400);
 assert.equal((await request("/api/example",{method:"POST",body:"bad"})).status,400);
});
