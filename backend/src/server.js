import { createServer } from 'node:http';
import { Server as SocketServer } from 'socket.io';
import app from './app.js';
import { env } from './config/env.js';
import { closeDatabasePool, initializeDatabasePool } from './config/database.js';

const httpServer = createServer(app);
const io = new SocketServer(httpServer, {
  cors: { origin: env.CLIENT_URL, credentials: true },
});

let shutdownRequested = false;
let shutdownPromise;

function closeSocketServer() {
  if (!httpServer.listening) {
    io.close();
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    io.close(resolve);
  });
}

function shutdown() {
  shutdownRequested = true;

  if (!shutdownPromise) {
    shutdownPromise = (async () => {
      await closeSocketServer();
      await closeDatabasePool();
    })();
  }

  return shutdownPromise;
}

function handleSignal(signal) {
  console.log(`Received ${signal}; shutting down PlayMate API`);

  void shutdown()
    .then(() => console.log('PlayMate API stopped'))
    .catch((error) => {
      console.error(`Graceful shutdown failed (${error.code || error.name})`);
      process.exitCode = 1;
    });
}

async function startServer() {
  try {
    await initializeDatabasePool();
  } catch (error) {
    console.error(`Oracle connection pool startup failed (${error.code || error.name})`);
    await closeDatabasePool();
    process.exitCode = 1;
    return;
  }

  if (shutdownRequested) {
    await closeDatabasePool();
    return;
  }

  httpServer.once('error', (error) => {
    console.error(`HTTP server failed (${error.code || error.name})`);
    process.exitCode = 1;
    void shutdown().catch((shutdownError) => {
      console.error(`Server shutdown failed (${shutdownError.code || shutdownError.name})`);
    });
  });

  httpServer.listen(env.PORT, () => {
    console.log(`PlayMate API listening on port ${env.PORT}`);
  });
}

process.once('SIGINT', () => handleSignal('SIGINT'));
process.once('SIGTERM', () => handleSignal('SIGTERM'));

void startServer().catch(async (error) => {
  console.error(`PlayMate API startup failed (${error.code || error.name})`);
  await closeDatabasePool().catch(() => {});
  process.exitCode = 1;
});
