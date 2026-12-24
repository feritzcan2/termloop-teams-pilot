import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isEven } from '../src/util/isEven.js';

test('isEven returns true for even integers', () => {
  assert.equal(isEven(2), true);
  assert.equal(isEven(-4), true);
});

test('isEven returns false for odd integers', () => {
  assert.equal(isEven(1), false);
  assert.equal(isEven(-3), false);
});

test('isEven treats zero as even', () => {
  assert.equal(isEven(0), true);
});
