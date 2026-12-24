import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countWords } from '../src/util/countWords.js';

test('countWords counts words separated by single spaces', () => {
  assert.equal(countWords('hello'), 1);
  assert.equal(countWords('one two three'), 3);
});

test('countWords treats any run of white space as one separator', () => {
  assert.equal(countWords('one  two\tthree\r\n\nfour'), 4);
});

test('countWords ignores leading and trailing white space', () => {
  assert.equal(countWords('  one two \n'), 2);
});

test('countWords returns 0 for empty or blank text', () => {
  assert.equal(countWords(''), 0);
  assert.equal(countWords(' \t\n'), 0);
});
