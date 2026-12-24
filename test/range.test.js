import { test } from 'node:test';
import assert from 'node:assert/strict';
import { range } from '../src/util/range.js';

test('range lists integers from start up to but not including end', () => {
  assert.deepEqual(range(1, 5), [1, 2, 3, 4]);
});

test('range handles negative bounds', () => {
  assert.deepEqual(range(-2, 2), [-2, -1, 0, 1]);
});

test('range is empty when end is not after start', () => {
  assert.deepEqual(range(3, 3), []);
  assert.deepEqual(range(5, 1), []);
});
