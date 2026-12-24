import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sum } from '../src/util/sum.js';

test('sum of an empty list is 0', () => {
  assert.equal(sum([]), 0);
});

test('sum of a single number is that number', () => {
  assert.equal(sum([7]), 7);
});

test('sum adds all numbers', () => {
  assert.equal(sum([1, 2, 3, 4]), 10);
});

test('sum handles negative numbers', () => {
  assert.equal(sum([5, -8, 1]), -2);
});
