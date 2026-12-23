const { test } = require("node:test");
const assert = require("node:assert/strict");
const math = require("../index");

test("original arithmetic and defaults remain compatible", () => {
  assert.equal(math.addition(5, 4), 9);
  assert.equal(math.multiplication(5, 4), 20);
  assert.equal(math.substraction(5, 4), 1);
  assert.equal(math.division(5, 4), 1.25);
  assert.equal(math.addition(), 0);
  assert.equal(math.division(), NaN);
  assert.equal(math.division(1, 0), Infinity);
  assert.equal(math.addition("2", 3), "23");
  assert.equal(math.multiplication("2", 3), 6);
  for (const fn of [math.addition, math.multiplication, math.substraction, math.division]) {
    assert.equal(fn("oops", 2), "Not a number");
  }
  assert.equal(math.subtraction, math.substraction);
});

test("statistics and percentage", () => {
  const data = [9, 1, 4, 2];
  assert.equal(math.sum(data), 16);
  assert.equal(math.average(data), 4);
  assert.equal(math.median(data), 3);
  assert.deepEqual(data, [9, 1, 4, 2]);
  assert.equal(math.median([7, 1, 2]), 2);
  assert.equal(math.percentage(15, 60), 25);
  assert.throws(() => math.percentage(1, 0), RangeError);
  for (const fn of [math.sum, math.average, math.median]) {
    assert.throws(() => fn([]), TypeError);
    assert.throws(() => fn([1, NaN]), TypeError);
    assert.throws(() => fn([1, "2"]), TypeError);
  }
});

test("clamping and rounding", () => {
  assert.equal(math.clamp(12, 0, 10), 10);
  assert.equal(math.clamp(-2, 0, 10), 0);
  assert.equal(math.clamp(5, 0, 10), 5);
  assert.throws(() => math.clamp(1, 2, 0), RangeError);
  assert.throws(() => math.clamp(Infinity, 0, 10), TypeError);
  assert.equal(math.round(1.005, 2), 1.01);
  assert.equal(math.round(-1.5), -1);
  assert.equal(math.round(1e-7, 8), 1e-7);
  assert.equal(math.round(1e308, 100), 1e308);
  assert.throws(() => math.round(1, -1), RangeError);
  assert.throws(() => math.round(1, 1.5), RangeError);
});
