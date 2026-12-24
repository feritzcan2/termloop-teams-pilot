import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reverseText } from '../src/util/reverseText.js';

test('reverseText reverses plain text', () => {
  assert.equal(reverseText('hello world'), 'dlrow olleh');
});

test('reverseText returns an empty string unchanged', () => {
  assert.equal(reverseText(''), '');
});

test('reverseText keeps characters outside the BMP intact', () => {
  assert.equal(reverseText('a😀b'), 'b😀a');
});
