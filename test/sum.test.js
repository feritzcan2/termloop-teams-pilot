import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sum } from '../src/util/sum.js';

test('sum returns 0 for an empty list', () => {
  assert.equal(sum([]), 0);
});

test('sum returns the only number of a single-item list', () => {
  assert.equal(sum([7]), 7);
});

test('sum adds several numbers', () => {
  assert.equal(sum([1, 2, 3, 4]), 10);
});

test('sum handles negative numbers', () => {
  assert.equal(sum([5, -8, 1]), -2);
});
