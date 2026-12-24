import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unique } from '../src/util/unique.js';

test('unique drops repeats and keeps first-seen order', () => {
  assert.deepEqual(unique([3, 1, 3, 2, 1]), [3, 1, 2]);
});

test('unique returns an empty array for an empty list', () => {
  assert.deepEqual(unique([]), []);
});

test('unique does not treat different types as repeats', () => {
  assert.deepEqual(unique([1, '1', 1]), [1, '1']);
});

test('unique does not change its input', () => {
  const list = ['a', 'a', 'b'];
  assert.deepEqual(unique(list), ['a', 'b']);
  assert.deepEqual(list, ['a', 'a', 'b']);
});
