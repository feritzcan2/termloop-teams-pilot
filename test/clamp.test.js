import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clamp } from '../src/util/clamp.js';

test('clamp returns a value inside the range unchanged', () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-1.5, -2, -1), -1.5);
});

test('clamp raises a value below the range to min', () => {
  assert.equal(clamp(-5, 0, 10), 0);
  assert.equal(clamp(-Infinity, 0, 10), 0);
});

test('clamp lowers a value above the range to max', () => {
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(clamp(Infinity, 0, 10), 10);
});

test('clamp keeps values on the boundaries', () => {
  assert.equal(clamp(0, 0, 10), 0);
  assert.equal(clamp(10, 0, 10), 10);
});
