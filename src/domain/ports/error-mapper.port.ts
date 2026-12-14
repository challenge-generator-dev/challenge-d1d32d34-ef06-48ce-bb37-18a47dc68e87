import { HttpErrorResponse } from '../models/http-error-response';

export const ERROR_MAPPER_PORT = Symbol('ErrorMapperPort');

export interface ErrorMapperPort {
  map(error: unknown): HttpErrorResponse;
}

export function isErrorMapperPort(value: unknown): value is ErrorMapperPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return typeof candidate.map === 'function';
}

export type ErrorMapperFactory = () => ErrorMapperPort;