import { createServer } from './app.js';

const port = Number.parseInt(process.env.PORT ?? '8080', 10);
const host = '0.0.0.0';

const server = createServer();

server.listen(port, host, () => {
  console.log(`listening on http://${host}:${port}`);
});

function shutdown(signal) {
  console.log(`received ${signal}, shutting down`);
  server.close((err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    process.exit(0);
  });
  server.closeIdleConnections();
  setTimeout(() => {
    console.error('forced shutdown after timeout');
    process.exit(1);
  }, 10_000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
