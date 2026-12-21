const test = require('node:test');
const assert = require('node:assert/strict');
const sum=require('../sum');
test('sum',()=>{assert.equal(sum(4,5),9);assert.equal(sum(-3,3),0);assert.equal(sum(0,0),0)});
