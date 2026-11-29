const {
  calculateAmount,
  calculateCartTotal,
  calculateFinalPayable
} = require('../business-logic');

test('TC-01', () => {
  expect(calculateAmount(120, 2)).toBe(240);
});

test('TC-02', () => {
  expect(calculateCartTotal([240, 60, 120])).toBe(420);
});

test('TC-03', () => {
  expect(calculateCartTotal([])).toBe(0);
});

test('TC-04', () => {
  expect(calculateFinalPayable(600)).toBe(540);
});