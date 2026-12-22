import { createServer as createHttpServer } from 'node:http';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
);

export const MAX_NAME_LENGTH = 64;

function send(res, status, body, headers = {}) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(payload),
    ...headers,
  });
  res.end(payload);
}

export function greetingFor(rawName, shout = false) {
  const trimmed = (rawName ?? '').trim();
  const name = trimmed === '' ? 'world' : trimmed.slice(0, MAX_NAME_LENGTH);
  const greeting = `Hello, ${name}!`;
  return shout ? greeting.toUpperCase() : greeting;
}

export function farewellFor(rawName) {
  const trimmed = (rawName ?? '').trim();
  const name = trimmed === '' ? 'world' : trimmed.slice(0, MAX_NAME_LENGTH);
  return `Goodbye, ${name}.`;
}

export function handler(req, res) {
  const url = new URL(req.url ?? '/', 'http://localhost');

  if (req.method !== 'GET') {
    send(res, 405, { error: 'method not allowed' }, { allow: 'GET' });
    return;
  }

  switch (url.pathname) {
    case '/health':
      send(res, 200, { status: 'ok' });
      return;
    case '/version':
      send(res, 200, {
        version: pkg.version,
        commit: process.env.GIT_COMMIT || 'unknown',
        environment: process.env.APP_ENV || 'local',
      });
      return;
    case '/greet':
      send(res, 200, {
        message: greetingFor(
          url.searchParams.get('name'),
          url.searchParams.get('shout') === '1',
        ),
      });
      return;
    case '/farewell':
      send(res, 200, { message: farewellFor(url.searchParams.get('name')) });
      return;
    default:
      send(res, 404, { error: 'not found' });
  }
}

export function createServer() {
  return createHttpServer(handler);
}
