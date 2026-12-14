import { CatalogUnavailableError } from '../domain/models/application-errors';
import type { HttpClient } from '../domain/ports/http-client.port';
import { HttpProductCatalogClient } from '../infrastructure/http/clients/http-product-catalog.client';

const BASE_URL = 'https://catalog.example.com';

describe('HttpProductCatalogClient', () => {
  it('lista y mapea productos externos', async () => {
    const request = jest.fn().mockResolvedValue({
      status: 200,
      body: {
        items: [
          {
            id: 'prod-1',
            name: 'Teclado mecánico',
            price: 120000,
            stock: 7,
            supplierCode: 'SUP-01',
          },
          {
            id: 'prod-2',
            name: 'Mouse inalámbrico',
            price: 80000,
            stock: 12,
            supplierCode: 'SUP-02',
          },
        ],
        page: 2,
        pageSize: 5,
        total: 7,
        provider: 'catalog-provider',
      },
    });
    const client = createClient(request);

    const result = await client.listProducts({ page: 2, pageSize: 5 });

    const sentRequest = request.mock.calls[0][0] as {
      method?: string;
      url?: string;
      query?: Record<string, unknown>;
    };

    expect(sentRequest).toMatchObject({
      method: 'GET',
      url: `${BASE_URL}/products`,
      query: { page: 2, pageSize: 5 },
    });
    expect(result).toEqual({
      items: [
        {
          id: 'prod-1',
          name: 'Teclado mecánico',
          price: 120000,
          stock: 7,
        },
        {
          id: 'prod-2',
          name: 'Mouse inalámbrico',
          price: 80000,
          stock: 12,
        },
      ],
      page: 2,
      pageSize: 5,
      total: 7,
    });
  });

  it('obtiene y mapea un producto externo', async () => {
    const request = jest.fn().mockResolvedValue({
      status: 200,
      body: {
        id: 'prod-1',
        name: 'Teclado mecánico',
        price: 120000,
        stock: 7,
        supplierCode: 'SUP-01',
        cost: 90000,
      },
    });
    const client = createClient(request);

    const result = await client.getProduct('prod-1');

    const sentRequest = request.mock.calls[0][0] as {
      method?: string;
      url?: string;
    };

    expect(sentRequest).toMatchObject({
      method: 'GET',
      url: `${BASE_URL}/products/prod-1`,
    });
    expect(result).toEqual({
      id: 'prod-1',
      name: 'Teclado mecánico',
      price: 120000,
      stock: 7,
    });
  });

  it('convierte el 404 externo en ausencia de producto', async () => {
    const request = jest.fn().mockResolvedValue({
      status: 404,
      body: {
        error: {
          code: 'NOT_FOUND',
          message: 'Producto no encontrado.',
        },
      },
    });
    const client = createClient(request);

    await expect(client.getProduct('prod-404')).resolves.toBeNull();
  });

  it('traduce timeouts y errores del proveedor', async () => {
    const timeout = new Error('La solicitud excedió el tiempo de espera.');
    const request = jest
      .fn()
      .mockRejectedValueOnce(timeout)
      .mockResolvedValueOnce({
        status: 503,
        body: { message: 'Proveedor no disponible.' },
      });
    const client = createClient(request);

    const timeoutError = await capture(client.getProduct('prod-1'));

    expect(timeoutError).toBeInstanceOf(CatalogUnavailableError);
    expect(
      (timeoutError as CatalogUnavailableError).getInternalCause(),
    ).toBe(timeout);

    const providerError = await capture(
      client.listProducts({ page: 1, pageSize: 10 }),
    );

    expect(providerError).toBeInstanceOf(CatalogUnavailableError);
  });

  it('rechaza payloads externos invalidos', async () => {
    const request = jest.fn().mockResolvedValue({
      status: 200,
      body: {
        items: [
          {
            id: 'prod-1',
            price: 'precio-invalido',
            stock: 'stock-invalido',
          },
        ],
        page: 1,
        pageSize: 10,
        total: 1,
      },
    });
    const client = createClient(request);

    const error = await capture(
      client.listProducts({ page: 1, pageSize: 10 }),
    );

    expect(error).toBeInstanceOf(CatalogUnavailableError);
  });
});

function createClient(request: jest.Mock): HttpProductCatalogClient {
  const httpClient = { request } as unknown as HttpClient;
  return new HttpProductCatalogClient(httpClient, BASE_URL);
}

async function capture(promise: Promise<unknown>): Promise<unknown> {
  try {
    await promise;
  } catch (error) {
    return error;
  }

  throw new Error('Se esperaba que la operación del catálogo fallara.');
}