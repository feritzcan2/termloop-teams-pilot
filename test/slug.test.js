import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slug } from '../src/slug.js';

test('joins words with a dash', () => {
  assert.equal(slug('Hello World'), 'hello-world');
});

test('collapses runs of separators into one dash', () => {
  assert.equal(slug('Hello,  World!'), 'hello-world');
});
