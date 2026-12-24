import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clamp } from '../src/util/clamp.js';

test('clamp raises a value below the range to min', () => {
  assert.equal(clamp(-5, 1, 10), 1);
});

test('clamp returns a value inside the range unchanged', () => {
  assert.equal(clamp(5, 1, 10), 5);
});

test('clamp lowers a value above the range to max', () => {
  assert.equal(clamp(15, 1, 10), 10);
});

test('clamp keeps values equal to the bounds', () => {
  assert.equal(clamp(1, 1, 10), 1);
  assert.equal(clamp(10, 1, 10), 10);
});
