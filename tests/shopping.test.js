const test = require('node:test');
const assert = require('node:assert/strict');

const {
calculateAmount,
calculateCartTotal,
calculateFinalPayable
}
=
require('../business-logic');

test('TC-01', ()=>{

assert.equal(
calculateAmount(120,2),
240
);

});

test('TC-02', ()=>{

assert.equal(
calculateCartTotal(
[240,60,120]
),
420
);

});

test('TC-03', ()=>{

assert.equal(
calculateCartTotal([]),
0
);

});

test('TC-04', ()=>{

assert.equal(
calculateFinalPayable(600),
540
);

});