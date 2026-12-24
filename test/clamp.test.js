import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clamp } from '../src/util/clamp.js';

test('clamp raises values below the range to min', () => {
  assert.equal(clamp(-5, 0, 10), 0);
});

test('clamp returns values within the range unchanged', () => {
  assert.equal(clamp(5, 0, 10), 5);
});

test('clamp lowers values above the range to max', () => {
  assert.equal(clamp(15, 0, 10), 10);
});

test('clamp keeps values equal to a bound', () => {
  assert.equal(clamp(0, 0, 10), 0);
  assert.equal(clamp(10, 0, 10), 10);
});
