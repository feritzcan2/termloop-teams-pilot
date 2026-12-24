import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unique } from '../src/util/unique.js';

test('unique removes repeats and keeps first-occurrence order', () => {
  assert.deepEqual(unique([3, 1, 3, 2, 1]), [3, 1, 2]);
});

test('unique returns an empty list for an empty list', () => {
  assert.deepEqual(unique([]), []);
});

test('unique does not modify its input', () => {
  const list = ['b', 'a', 'b'];
  assert.deepEqual(unique(list), ['b', 'a']);
  assert.deepEqual(list, ['b', 'a', 'b']);
});
