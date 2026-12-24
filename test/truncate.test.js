import { test } from 'node:test';
import assert from 'node:assert/strict';
import { truncate } from '../src/util/truncate.js';

test('truncate leaves text shorter than max unchanged', () => {
  assert.equal(truncate('hi', 5), 'hi');
  assert.equal(truncate('', 5), '');
});

test('truncate leaves text of exactly max characters unchanged', () => {
  assert.equal(truncate('hello', 5), 'hello');
});

test('truncate cuts longer text to max characters including the ellipsis', () => {
  const result = truncate('hello world', 5);
  assert.equal(result, 'hell…');
  assert.equal(result.length, 5);
});

test('truncate handles a max of one and zero', () => {
  assert.equal(truncate('hello', 1), '…');
  assert.equal(truncate('hello', 0), '');
});
