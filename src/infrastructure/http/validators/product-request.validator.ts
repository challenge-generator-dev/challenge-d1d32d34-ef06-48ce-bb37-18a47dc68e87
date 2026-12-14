// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ZodError, z } from 'zod';

import { ValidationError } from '../../../domain/models/application-errors';
import {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
  ProductQuery,
} from '../../../domain/models/catalog';

const INTEGER_PATTERN = /^[+-]?\d+$/;

const pageSchema = z.preprocess(
  (value) => normalizeInteger(value, DEFAULT_PAGE),
  z.number().int().min(DEFAULT_PAGE),
);

const pageSizeSchema = z.preprocess(
  (value) => normalizeInteger(value, DEFAULT_PAGE_SIZE),
  z.number().int().min(1).max(MAX_PAGE_SIZE),
);

const productQueryObjectSchema = z.object({
  page: pageSchema,
  pageSize: pageSizeSchema,
});

/**
 * Esquema reutilizable para consumidores que validan la consulta completa.
 * La conversión previa admite los valores string que Express entrega en req.query.
 */
export const productQuerySchema = z.preprocess(
  (value) => (value === undefined ? {} : value),
  productQueryObjectSchema,
);

/** El identificador se normaliza sin espacios laterales y nunca puede quedar vacío. */
export const productIdSchema = z.string().trim().min(1);

function normalizeInteger(value: unknown, defaultValue: number): unknown {
  if (value === undefined) {
    return defaultValue;
  }

  if (typeof value !== 'string') {
    return value;
  }

  const normalized = value.trim();
  if (!INTEGER_PATTERN.test(normalized)) {
    return value;
  }

  const parsed = Number(normalized);
  return Number.isSafeInteger(parsed) ? parsed : value;
}

function resolveFieldName(path: readonly (string | number)[], fallback: string): string {
  const [firstSegment] = path;
  return typeof firstSegment === 'string' || typeof firstSegment === 'number'
    ? String(firstSegment)
    : fallback;
}

function buildValidationDetails(
  error: ZodError,
  fallbackField: string,
): Record<string, string[]> {
  const details: Record<string, string[]> = {};

  for (const issue of error.issues) {
    const field = resolveFieldName(issue.path, fallbackField);
    const messages = details[field] ?? [];

    if (!messages.includes(issue.message)) {
      messages.push(issue.message);
    }

    details[field] = messages;
  }

  return details;
}

function throwQueryValidationError(error: ZodError): never {
  throw new ValidationError(
    'Los parámetros de consulta del catálogo no son válidos.',
    buildValidationDetails(error, 'query'),
  );
}

function throwProductIdValidationError(error: ZodError): never {
  throw new ValidationError(
    'El identificador del producto no es válido.',
    buildValidationDetails(error, 'id'),
  );
}

/**
 * Valida la query HTTP completa y materializa los valores por defecto del dominio.
 * Los valores inválidos se rechazan: pageSize nunca se recorta silenciosamente.
 */
export function parseProductQuery(input: unknown): ProductQuery {
  throw new Error('TODO(reto): parseProductQuery');
}

/** Valida el parámetro de ruta y devuelve su forma normalizada. */
export function parseProductId(input: unknown): string {
  throw new Error('TODO(reto): parseProductId');
}

export const validateProductQuery = parseProductQuery;
export const validateProductId = parseProductId;

/**
 * Fachada de la validación de borde para que el router no dependa de Zod.
 */
export class ProductRequestValidator {
  validateQuery(input: unknown): ProductQuery {
    throw new Error('TODO(reto): validateQuery');
  }

  validateProductQuery(input: unknown): ProductQuery {
    throw new Error('TODO(reto): validateProductQuery');
  }

  validateId(input: unknown): string {
    throw new Error('TODO(reto): validateId');
  }

  validateProductId(input: unknown): string {
    throw new Error('TODO(reto): validateProductId');
  }
}

export const productRequestValidator = new ProductRequestValidator();