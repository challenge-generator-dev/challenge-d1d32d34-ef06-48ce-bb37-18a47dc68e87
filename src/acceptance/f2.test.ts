import type { NextFunction, Request, Response } from 'express';
import {
  CatalogUnavailableError,
  ProductNotFoundError,
  ValidationError,
} from '../domain/models/application-errors';
import type { HttpErrorResponse } from '../domain/models/http-error-response';
import type { ErrorMapperPort } from '../domain/ports/error-mapper.port';
import { mapErrorToHttpResponse } from '../application/mappers/error-http-response.mapper';
import { createErrorHandler } from '../infrastructure/http/middlewares/error-handler.middleware';

describe('mapErrorToHttpResponse', () => {
  it('mapea validacion a 400', () => {
    const details = {
      page: ['La página debe ser un entero mayor o igual a 1.'],
    };
    const error = new ValidationError('La solicitud contiene datos inválidos.', details);

    const response = mapErrorToHttpResponse(error);

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.details).toEqual(details);
  });

  it('mapea producto inexistente a 404', () => {
    const response = mapErrorToHttpResponse(new ProductNotFoundError('prod-404'));

    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe('PRODUCT_NOT_FOUND');
  });

  it('mapea indisponibilidad a 503', () => {
    const cause = new Error('timeout al consultar https://proveedor.interno');
    const response = mapErrorToHttpResponse(new CatalogUnavailableError(undefined, cause));

    expect(response.status).toBe(503);
    expect(response.body.error.code).toBe('CATALOG_UNAVAILABLE');

    const serialized = JSON.stringify(response);
    expect(serialized).not.toContain('timeout');
    expect(serialized).not.toContain('proveedor.interno');
  });

  it('sanea errores desconocidos', () => {
    const sensitiveError = new Error('token secreto del proveedor');
    sensitiveError.stack = 'STACK_SENSIBLE';

    const response = mapErrorToHttpResponse(sensitiveError);

    expect(response.status).toBe(500);
    expect(response.body.error.code).toBe('INTERNAL_ERROR');

    const serialized = JSON.stringify(response);
    expect(serialized).not.toContain('token secreto');
    expect(serialized).not.toContain('STACK_SENSIBLE');
  });
});

describe('createErrorHandler', () => {
  it('responde con el estado y cuerpo mapeados', () => {
    const originalError = new Error('entrada inválida');
    const mapped: HttpErrorResponse = {
      status: 400,
      body: {
        error: {
          code: 'VALIDATION_ERROR',
          message: 'La solicitud contiene datos inválidos.',
        },
      },
    };
    const mapper: ErrorMapperPort = {
      map: jest.fn().mockReturnValue(mapped),
    };
    const { response, status, json } = createResponseDouble(false);
    const next = jest.fn();

    createErrorHandler(mapper)(
      {} as Request,
      response,
      next as unknown as NextFunction,
    );

    expect(mapper.map).toHaveBeenCalledWith(originalError);
    expect(status).toHaveBeenCalledWith(400);
    expect(json).toHaveBeenCalledWith(mapped.body);
    expect(next).not.toHaveBeenCalled();
  });

  it('delega cuando la respuesta ya comenzo', () => {
    const originalError = new Error('fallo durante el streaming');
    const mapper: ErrorMapperPort = {
      map: jest.fn(),
    };
    const { response, status, json } = createResponseDouble(true);
    const next = jest.fn();

    createErrorHandler(mapper)(
      {} as Request,
      response,
      next as unknown as NextFunction,
    );

    expect(next).toHaveBeenCalledWith(originalError);
    expect(mapper.map).not.toHaveBeenCalled();
    expect(status).not.toHaveBeenCalled();
    expect(json).not.toHaveBeenCalled();
  });

  it('delega cuando falla el mapeador', () => {
    const originalError = new Error('entrada inválida');
    const mappingFailure = new Error('fallo del mapeador');
    const mapper: ErrorMapperPort = {
      map: jest.fn(() => {
        throw mappingFailure;
      }),
    };
    const { response, status, json } = createResponseDouble(false);
    const next = jest.fn();

    createErrorHandler(mapper)(
      {} as Request,
      response,
      next as unknown as NextFunction,
    );

    expect(next).toHaveBeenCalledWith(mappingFailure);
    expect(status).not.toHaveBeenCalled();
    expect(json).not.toHaveBeenCalled();
  });
});

function createResponseDouble(headersSent: boolean): {
  response: Response;
  status: jest.Mock;
  json: jest.Mock;
} {
  const status = jest.fn();
  const json = jest.fn();
  const response = {
    headersSent,
    writableEnded: false,
    status: status.mockReturnThis(),
    json,
  } as unknown as Response;

  return { response, status, json };
}