import express, { Express, NextFunction, Request, Response } from 'express';
import request from 'supertest';
import { ProductService } from '../application/services/product.service';
import {
  CatalogUnavailableError,
  ProductNotFoundError,
  ValidationError,
} from '../domain/models/application-errors';
import { Product, ProductPage, ProductQuery } from '../domain/models/catalog';
import { ProductCatalogPort } from '../domain/ports/product-catalog.port';
import { ProductServicePort } from '../domain/ports/product-service.port';
import { createProductRouter } from '../infrastructure/http/routers/product.router';

const PRODUCT: Product = {
  id: 'prod-1',
  name: 'Teclado mecánico',
  price: 250000,
  stock: 8,
};

const PRODUCT_PAGE: ProductPage = {
  items: [
    PRODUCT,
    {
      id: 'prod-2',
      name: 'Mouse inalámbrico',
      price: 90000,
      stock: 15,
    },
  ],
  page: 1,
  pageSize: 10,
  total: 2,
};

const PRODUCT_QUERY: ProductQuery = {
  page: 1,
  pageSize: 10,
};

function createProductServiceFake(
  overrides: Partial<ProductServicePort> = {},
): ProductServicePort {
  return {
    listProducts: jest.fn(),
    getProduct: jest.fn(),
    ...overrides,
  };
}

function createProductCatalogFake(
  overrides: Partial<ProductCatalogPort> = {},
): ProductCatalogPort {
  return {
    listProducts: jest.fn(),
    getProduct: jest.fn(),
    ...overrides,
  };
}

function createTestApplication(
  service: ProductServicePort,
  onError: (error: unknown) => void,
): Express {
  const application = express();
  application.use('/api', createProductRouter(service));
  application.use(
    (
      error: unknown,
      _request: Request,
      response: Response,
      _next: NextFunction,
    ) => {
      onError(error);
      response.status(502).json({ captured: true });
    },
  );
  return application;
}

describe('fase f1 - definición de endpoints y validación básica', () => {
  it('lista productos con una query valida', async () => {
    const listProducts = jest.fn().mockResolvedValue(PRODUCT_PAGE);
    const service = createProductServiceFake({ listProducts });
    const application = createTestApplication(service, () => undefined);

    const response = await request(application)
      .get('/api/products')
      .query({ page: 1, pageSize: 10 });

    expect(response.status).toBe(200);
    expect(response.body).toEqual(PRODUCT_PAGE);
    expect(listProducts).toHaveBeenCalledTimes(1);
    expect(listProducts).toHaveBeenCalledWith({ page: 1, pageSize: 10 });
  });

  it('obtiene un producto por su identificador', async () => {
    const getProduct = jest.fn().mockResolvedValue(PRODUCT);
    const service = createProductServiceFake({ getProduct });
    const application = createTestApplication(service, () => undefined);

    const response = await request(application).get('/api/products/prod-1');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(PRODUCT);
    expect(getProduct).toHaveBeenCalledTimes(1);
    expect(getProduct).toHaveBeenCalledWith('prod-1');
  });

  it('rechaza paginacion invalida antes de llamar al servicio', async () => {
    const listProducts = jest.fn();
    const service = createProductServiceFake({ listProducts });
    const capturedErrors: unknown[] = [];
    const application = createTestApplication(service, (error) => {
      capturedErrors.push(error);
    });

    const invalidPage = await request(application)
      .get('/api/products')
      .query({ page: 0, pageSize: 10 });
    const invalidPageSize = await request(application)
      .get('/api/products')
      .query({ page: 1, pageSize: 101 });

    expect(invalidPage.status).toBe(502);
    expect(invalidPageSize.status).toBe(502);
    expect(capturedErrors).toHaveLength(2);
    expect(capturedErrors[0]).toBeInstanceOf(ValidationError);
    expect(capturedErrors[1]).toBeInstanceOf(ValidationError);
    expect(listProducts).not.toHaveBeenCalled();
  });

  it('propaga un fallo del servicio sin ocultarlo', async () => {
    const failure = new Error('fallo inesperado del servicio');
    const listProducts = jest.fn().mockRejectedValue(failure);
    const service = createProductServiceFake({ listProducts });
    const capturedErrors: unknown[] = [];
    const application = createTestApplication(service, (error) => {
      capturedErrors.push(error);
    });

    const response = await request(application)
      .get('/api/products')
      .query({ page: 1, pageSize: 10 });

    expect(response.status).toBe(502);
    expect(response.body).toEqual({ captured: true });
    expect(capturedErrors).toEqual([failure]);
    expect(listProducts).toHaveBeenCalledWith({ page: 1, pageSize: 10 });
  });
});

describe('fase f1 - casos de uso del catálogo', () => {
  it('lista el catalogo mediante el puerto', async () => {
    const listProducts = jest.fn().mockResolvedValue(PRODUCT_PAGE);
    const catalog = createProductCatalogFake({ listProducts });
    const service = new ProductService(catalog);

    await expect(service.listProducts(PRODUCT_QUERY)).resolves.toBe(PRODUCT_PAGE);
    expect(listProducts).toHaveBeenCalledTimes(1);
    expect(listProducts).toHaveBeenCalledWith(PRODUCT_QUERY);
  });

  it('devuelve un producto existente', async () => {
    const getProduct = jest.fn().mockResolvedValue(PRODUCT);
    const catalog = createProductCatalogFake({ getProduct });
    const service = new ProductService(catalog);

    await expect(service.getProduct('prod-1')).resolves.toBe(PRODUCT);
    expect(getProduct).toHaveBeenCalledTimes(1);
    expect(getProduct).toHaveBeenCalledWith('prod-1');
  });

  it('informa producto inexistente', async () => {
    const getProduct = jest.fn().mockResolvedValue(null);
    const catalog = createProductCatalogFake({ getProduct });
    const service = new ProductService(catalog);

    await expect(service.getProduct('prod-404')).rejects.toBeInstanceOf(
      ProductNotFoundError,
    );
    expect(getProduct).toHaveBeenCalledWith('prod-404');
  });

  it('no convierte un fallo del catalogo en un resultado vacio', async () => {
    const failure = new CatalogUnavailableError(
      'El proveedor no respondió a tiempo.',
      new Error('timeout del proveedor'),
    );
    const listProducts = jest.fn().mockRejectedValue(failure);
    const getProduct = jest.fn().mockRejectedValue(failure);
    const catalog = createProductCatalogFake({ listProducts, getProduct });
    const service = new ProductService(catalog);

    await expect(service.listProducts(PRODUCT_QUERY)).rejects.toBe(failure);
    await expect(service.getProduct('prod-1')).rejects.toBe(failure);
  });
});