import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capitalize } from '../src/util/capitalize.js';

test('capitalize upper-cases the first letter', () => {
  assert.equal(capitalize('hello'), 'Hello');
});

test('capitalize leaves the rest of the text unchanged', () => {
  assert.equal(capitalize('hELLO wORLD'), 'HELLO wORLD');
});

test('capitalize leaves already capitalized text unchanged', () => {
  assert.equal(capitalize('Hello'), 'Hello');
});

test('capitalize returns an empty string for empty text', () => {
  assert.equal(capitalize(''), '');
});
