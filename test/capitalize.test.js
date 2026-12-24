import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capitalize } from '../src/util/capitalize.js';

test('capitalize upper-cases the first letter', () => {
  assert.equal(capitalize('hello'), 'Hello');
});

test('capitalize leaves the rest unchanged', () => {
  assert.equal(capitalize('hello World ABC'), 'Hello World ABC');
  assert.equal(capitalize('ABC'), 'ABC');
});

test('capitalize returns an empty string for an empty string', () => {
  assert.equal(capitalize(''), '');
});
