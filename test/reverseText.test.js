import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reverseText } from '../src/util/reverseText.js';

test('reverseText reverses plain text', () => {
  assert.equal(reverseText('Hello, Ada!'), '!adA ,olleH');
});

test('reverseText returns an empty string unchanged', () => {
  assert.equal(reverseText(''), '');
});

test('reverseText keeps surrogate pairs intact', () => {
  assert.equal(reverseText('a😀b🚀'), '🚀b😀a');
});
