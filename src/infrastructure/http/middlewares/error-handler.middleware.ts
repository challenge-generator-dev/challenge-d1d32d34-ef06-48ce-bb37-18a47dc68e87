// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { ErrorRequestHandler } from 'express';
import type { HttpErrorResponse } from '../../../domain/models/http-error-response';
import type { ErrorMapperPort } from '../../../domain/ports/error-mapper.port';

export type ExpressErrorHandler = ErrorRequestHandler;

export function createErrorHandler(mapper: ErrorMapperPort): ExpressErrorHandler {
  throw new Error('TODO(reto): createErrorHandler');
}