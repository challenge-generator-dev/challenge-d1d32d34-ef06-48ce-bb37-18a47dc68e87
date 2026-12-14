// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { NextFunction, Request, RequestHandler, Response, Router } from 'express';
import { ValidationError } from '../../../domain/models/application-errors';
import {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
  ProductQuery,
} from '../../../domain/models/catalog';
import { ProductServicePort } from '../../../domain/ports/product-service.port';

type AsyncRoute = (
  request: Request,
  response: Response,
  next: NextFunction,
) => Promise<void>;

function asyncRoute(route: AsyncRoute): RequestHandler {
  throw new Error('TODO(reto): asyncRoute');
}

export function createProductRouter(service: ProductServicePort): Router {
  const router = Router();

  router.get(
    '/products',
    asyncRoute(async (request, response) => {
      throw new Error('TODO(reto): get');
    }),
  );

  router.get(
    '/products/:id',
    asyncRoute(async (request, response) => {
      throw new Error('TODO(reto): get');
    }),
  );

  return router;
}

function parseProductQuery(rawQuery: unknown): ProductQuery {
  throw new Error('TODO(reto): parseProductQuery');
}

function parseProductId(rawProductId: unknown): string {
  throw new Error('TODO(reto): parseProductId');
}

function parseIntegerParameter(
  rawValue: unknown,
  defaultValue: number,
  field: string,
  minimum: number,
  maximum: number,
  details: Record<string, string>,
): number {
  throw new Error('TODO(reto): parseIntegerParameter');
}

function parseIntegerValue(rawValue: unknown): number | null {
  throw new Error('TODO(reto): parseIntegerValue');
}

function asRecord(value: unknown): Record<string, unknown> {
  throw new Error('TODO(reto): asRecord');
}