import { test } from "node:test";
import assert from "node:assert/strict";
import {lookup,search} from "../src/lib/decisions.js";
test("current answer precedes history",()=>{
 const r=search(" EXPORT ");assert.ok(r.ok);
 assert.deepEqual(r.rows.map(x=>[x.id,x.supersededBy]),[["D03",null],["D02","D03"]]);
});
test("case folded ID and missing evidence",()=>{
 const r=search("ｄ０１");assert.ok(r.ok);assert.equal(r.rows[0].choice,"SQLite");
 assert.equal(search("not-a-topic").ok,false);
});
test("malformed, oversized, extra and empty arguments",()=>{
 for(const x of ["{","null","[]",'{"query":2}','{"query":" ","path":"x"}','{"query":"x","path":"y"}','{"query":" "}',JSON.stringify({query:"x".repeat(65)}),"x".repeat(513)]) assert.equal(lookup(x).ok,false);
});
