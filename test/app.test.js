import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from '../src/app.js';

const pkg = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
);

let server;
let baseUrl;

before(async () => {
  server = createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

async function request(path, options) {
  const res = await fetch(`${baseUrl}${path}`, options);
  assert.equal(res.headers.get('content-type'), 'application/json; charset=utf-8');
  return { status: res.status, headers: res.headers, body: await res.json() };
}

test('GET /health returns ok', async () => {
  const { status, body } = await request('/health');
  assert.equal(status, 200);
  assert.deepEqual(body, { status: 'ok' });
});

test('GET /version reports defaults when env is unset', async () => {
  const saved = { commit: process.env.GIT_COMMIT, env: process.env.APP_ENV };
  delete process.env.GIT_COMMIT;
  delete process.env.APP_ENV;
  try {
    const { status, body } = await request('/version');
    assert.equal(status, 200);
    assert.deepEqual(body, {
      version: pkg.version,
      commit: 'unknown',
      environment: 'local',
    });
  } finally {
    if (saved.commit !== undefined) process.env.GIT_COMMIT = saved.commit;
    if (saved.env !== undefined) process.env.APP_ENV = saved.env;
  }
});

test('GET /version reads GIT_COMMIT and APP_ENV', async () => {
  const saved = { commit: process.env.GIT_COMMIT, env: process.env.APP_ENV };
  process.env.GIT_COMMIT = 'abc1234';
  process.env.APP_ENV = 'production';
  try {
    const { status, body } = await request('/version');
    assert.equal(status, 200);
    assert.deepEqual(body, {
      version: pkg.version,
      commit: 'abc1234',
      environment: 'production',
    });
  } finally {
    if (saved.commit === undefined) delete process.env.GIT_COMMIT;
    else process.env.GIT_COMMIT = saved.commit;
    if (saved.env === undefined) delete process.env.APP_ENV;
    else process.env.APP_ENV = saved.env;
  }
});

test('GET /greet defaults to world', async () => {
  const { status, body } = await request('/greet');
  assert.equal(status, 200);
  assert.deepEqual(body, { message: 'Hello, world!' });
});

test('GET /greet with a blank name defaults to world', async () => {
  const { body } = await request('/greet?name=%20%20');
  assert.deepEqual(body, { message: 'Hello, world!' });
});

test('GET /greet trims the name', async () => {
  const { status, body } = await request('/greet?name=%20Ada%20');
  assert.equal(status, 200);
  assert.deepEqual(body, { message: 'Hello, Ada!' });
});

test('GET /greet caps the name at 64 characters', async () => {
  const long = 'x'.repeat(100);
  const { status, body } = await request(`/greet?name=${long}`);
  assert.equal(status, 200);
  assert.deepEqual(body, { message: `Hello, ${'x'.repeat(64)}!` });
});

test('GET /greet trims the name before capping it', async () => {
  const padded = await request(`/greet?name=${'%20'.repeat(64)}Ada`);
  assert.deepEqual(padded.body, { message: 'Hello, Ada!' });

  const long = await request(`/greet?name=${'%20'.repeat(10)}${'x'.repeat(64)}`);
  assert.deepEqual(long.body, { message: `Hello, ${'x'.repeat(64)}!` });
});

test('unknown path returns 404', async () => {
  const { status, body } = await request('/nope');
  assert.equal(status, 404);
  assert.deepEqual(body, { error: 'not found' });
});

test('non-GET method returns 405', async () => {
  const { status, headers, body } = await request('/health', { method: 'POST' });
  assert.equal(status, 405);
  assert.equal(headers.get('allow'), 'GET');
  assert.deepEqual(body, { error: 'method not allowed' });
});

test('GET /greet?shout=1 upper-cases the greeting', async () => {
  const { status, body } = await request('/greet?name=Ada&shout=1');
  assert.equal(status, 200);
  assert.deepEqual(body, { message: 'HELLO, ADA!' });
});

test('GET /greet ignores shout values other than 1', async () => {
  const { body } = await request('/greet?name=Ada&shout=yes');
  assert.deepEqual(body, { message: 'Hello, Ada!' });
});
