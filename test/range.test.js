import { test } from 'node:test';
import assert from 'node:assert/strict';
import { range } from '../src/util/range.js';

test('range includes start and excludes end', () => {
  assert.deepEqual(range(1, 4), [1, 2, 3]);
});

test('range crosses zero', () => {
  assert.deepEqual(range(-2, 2), [-2, -1, 0, 1]);
});

test('range is empty when start equals end', () => {
  assert.deepEqual(range(3, 3), []);
});

test('range is empty when start is after end', () => {
  assert.deepEqual(range(4, 1), []);
});
