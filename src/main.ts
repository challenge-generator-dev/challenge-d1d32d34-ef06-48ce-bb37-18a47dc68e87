import type { Server } from 'node:http';

import { startServer } from './server';

const FORCED_SHUTDOWN_TIMEOUT_MS = 10_000;

async function bootstrap(): Promise<void> {
  const server = await startServer();

  console.log('[server] API de catálogo escuchando en ' + resolveListeningUrl(server));

  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    console.log('[server] Señal ' + signal + ' recibida; cerrando el servidor HTTP.');

    const forcedShutdown = setTimeout(() => {
      console.error('[server] El cierre ordenado excedió el tiempo límite.');
      process.exit(1);
    }, FORCED_SHUTDOWN_TIMEOUT_MS);
    forcedShutdown.unref();

    server.close((error) => {
      clearTimeout(forcedShutdown);

      if (error !== undefined) {
        console.error('[server] Error al cerrar el servidor HTTP.', error);
        process.exit(1);
        return;
      }

      console.log('[server] Servidor HTTP detenido.');
      process.exit(0);
    });
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

function resolveListeningUrl(server: Server): string {
  const address = server.address();

  if (address === null) {
    return 'una dirección no disponible';
  }

  if (typeof address === 'string') {
    return address;
  }

  const host = address.address === '::' || address.address === '0.0.0.0'
    ? 'localhost'
    : address.address;

  return 'http://' + host + ':' + String(address.port);
}

void bootstrap().catch((error: unknown) => {
  console.error('[server] No fue posible iniciar la aplicación.', error);
  process.exitCode = 1;
});