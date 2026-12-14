import express, {
  type ErrorRequestHandler,
  type Express,
  type RequestHandler,
} from 'express';

import { mapErrorToHttpResponse } from './application/mappers/error-http-response.mapper';
import { ProductService } from './application/services/product.service';
import { ErrorMapperPort } from './domain/ports/error-mapper.port';
import { AppConfig } from './infrastructure/config/app-config';
import { FetchHttpClient } from './infrastructure/http/clients/fetch-http-client';
import { HttpProductCatalogClient } from './infrastructure/http/clients/http-product-catalog.client';
import {
  createErrorHandler,
  ExpressErrorHandler,
} from './infrastructure/http/middlewares/error-handler.middleware';
import { createProductRouter } from './infrastructure/http/routers/product.router';

const API_BASE_PATH = '/api';
const CATALOG_API_KEY_HEADER = 'x-api-key';

// Composición de la aplicación: cada adaptador se construye aquí y se inyecta
// hacia adentro. La lógica de negocio del servicio y la validación de borde viven
// en sus piezas dueñas; este archivo solo las conecta.
export function createApp(config: AppConfig): Express {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json());

  const httpClient = new FetchHttpClient({
    timeoutMs: config.catalogTimeoutMs,
    defaultHeaders: buildProviderHeaders(config.catalogApiKey),
  });
  const productCatalog = new HttpProductCatalogClient(httpClient, config.catalogBaseUrl);
  const errorMapper: ErrorMapperPort = {
    map: (error: unknown) => mapErrorToHttpResponse(error),
  };

  app.get('/health', (_request, response) => {
    response.status(200).json({
      status: 'ok',
      service: 'product-catalog-api',
    });
  });

  // El router y el manejador terminal se resuelven bajo demanda: sus implementaciones
  // viven en las piezas del ejercicio y el proceso debe poder arrancar antes de completarlas.
  // El servicio de aplicación se construye solo cuando el router se necesita por primera vez.
  app.use(
    API_BASE_PATH,
    createDeferredProductRouter(() => new ProductService(productCatalog)),
  );
  app.use(createDeferredErrorHandler(errorMapper));

  return app;
}

function buildProviderHeaders(apiKey: string | undefined): Record<string, string> {
  const headers: Record<string, string> = {
    accept: 'application/json',
  };

  if (apiKey !== undefined) {
    headers[CATALOG_API_KEY_HEADER] = apiKey;
  }

  return headers;
}

function createDeferredProductRouter(createService: () => ProductService): RequestHandler {
  let router: ReturnType<typeof createProductRouter> | undefined;

  return (request, response, next) => {
    try {
      if (router === undefined) {
        router = createProductRouter(createService());
      }

      router.handle(request, response, next);
    } catch (error) {
      next(error);
    }
  };
}

function createDeferredErrorHandler(errorMapper: ErrorMapperPort): ErrorRequestHandler {
  let errorHandler: ExpressErrorHandler | undefined;

  return (error, request, response, next) => {
    try {
      if (errorHandler === undefined) {
        errorHandler = createErrorHandler(errorMapper);
      }

      errorHandler(error, request, response, next);
    } catch (handlerError) {
      next(handlerError);
    }
  };
}