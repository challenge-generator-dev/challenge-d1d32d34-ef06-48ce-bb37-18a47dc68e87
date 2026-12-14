import { createServer, type Server } from 'node:http';

import { createApp } from './app';
import {
  loadConfig,
  type AppConfig,
} from './infrastructure/config/app-config';

export function createHttpServer(config: AppConfig): Server {
  return createServer(createApp(config));
}

export async function startServer(
  config: AppConfig = loadConfig(process.env),
): Promise<Server> {
  const server = createHttpServer(config);

  await new Promise<void>((resolve, reject) => {
    const handleError = (error: Error): void => {
      server.off('listening', handleListening);
      reject(error);
    };

    const handleListening = (): void => {
      server.off('error', handleError);
      resolve();
    };

    server.once('error', handleError);
    server.once('listening', handleListening);
    server.listen(config.port);
  });

  return server;
}