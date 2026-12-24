import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capitalize } from '../src/util/capitalize.js';

test('capitalize upper-cases the first letter', () => {
  assert.equal(capitalize('hello'), 'Hello');
  assert.equal(capitalize('a'), 'A');
});

test('capitalize leaves the rest unchanged', () => {
  assert.equal(capitalize('hello World'), 'Hello World');
  assert.equal(capitalize('hELLO'), 'HELLO');
  assert.equal(capitalize('Hello'), 'Hello');
});

test('capitalize returns an empty string for an empty string', () => {
  assert.equal(capitalize(''), '');
});
