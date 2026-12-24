import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chunk } from '../src/util/chunk.js';

test('chunk splits a list evenly', () => {
  assert.deepEqual(chunk([1, 2, 3, 4], 2), [[1, 2], [3, 4]]);
});

test('chunk puts the remainder in a shorter last list', () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
});

test('chunk returns one list when size exceeds the length', () => {
  assert.deepEqual(chunk([1, 2], 5), [[1, 2]]);
});

test('chunk returns no lists for an empty list', () => {
  assert.deepEqual(chunk([], 3), []);
});

test('chunk rejects a size that is not a positive integer', () => {
  for (const size of [0, -1, 1.5, NaN, '2', undefined]) {
    assert.throws(() => chunk([1, 2], size), RangeError);
  }
});
