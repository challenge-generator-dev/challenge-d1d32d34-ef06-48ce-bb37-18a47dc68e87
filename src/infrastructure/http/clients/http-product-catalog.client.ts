// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { CatalogUnavailableError } from '../../../domain/models/application-errors';
import type {
  Product,
  ProductPage,
  ProductQuery,
} from '../../../domain/models/catalog';
import type { HttpClient } from '../../../domain/ports/http-client.port';
import type { ProductCatalogPort } from '../../../domain/ports/product-catalog.port';
import {
  externalProductPageSchema,
  externalProductSchema,
  type ExternalProductPageDto,
  type ExternalProductDto,
} from '../dtos/external-product.dto';

const DEFAULT_TIMEOUT_MS = 5000;
const PRODUCTS_PATH = '/products';

const PRODUCT_ID_KEYS = [
  'id',
  'productId',
  'product_id',
  'productCode',
  'product_code',
  'sku',
  'code',
] as const;

const PRODUCT_NAME_KEYS = [
  'name',
  'title',
  'productName',
  'product_name',
  'displayName',
  'display_name',
  'description',
] as const;

const PRODUCT_PRICE_KEYS = [
  'price',
  'unitPrice',
  'unit_price',
  'salePrice',
  'sale_price',
  'priceAmount',
  'price_amount',
  'amount',
  'value',
] as const;

const PRODUCT_STOCK_KEYS = [
  'stock',
  'availableStock',
  'available_stock',
  'stockAvailable',
  'stock_available',
  'availableQuantity',
  'available_quantity',
  'stockQuantity',
  'stock_quantity',
  'available',
  'quantity',
  'inventory',
] as const;

const ITEM_COLLECTION_KEYS = [
  'items',
  'products',
  'content',
  'results',
  'records',
  'data',
] as const;

const PAGE_KEYS = [
  'page',
  'currentPage',
  'current_page',
  'pageNumber',
  'page_number',
  'number',
] as const;

const PAGE_SIZE_KEYS = [
  'pageSize',
  'page_size',
  'size',
  'perPage',
  'per_page',
  'limit',
] as const;

const TOTAL_KEYS = [
  'total',
  'totalItems',
  'total_items',
  'totalCount',
  'total_count',
  'totalElements',
  'total_elements',
  'count',
] as const;

type UnknownRecord = Record<string, unknown>;

interface NormalizedHttpResponse {
  status: number;
  payload: unknown;
}

interface SchemaParseResult {
  success: boolean;
  value?: unknown;
}

export class HttpProductCatalogClient implements ProductCatalogPort {
  private readonly baseUrl: string;

  constructor(
    private readonly httpClient: HttpClient,
    baseUrl: string,
  ) {
    this.baseUrl = baseUrl.trim().replace(/\/+$/, '');
  }

  async listProducts(query: ProductQuery): Promise<ProductPage> {
    throw new Error('TODO(reto): listProducts');
  }

  async getProduct(productId: string): Promise<Product | null> {
    throw new Error('TODO(reto): getProduct');
  }

  private buildUrl(path: string): string {
    throw new Error('TODO(reto): buildUrl');
  }

  private async executeGet(
    url: string,
    query?: Record<string, string | number>,
  ): Promise<unknown> {
    throw new Error('TODO(reto): executeGet');
  }

  private buildHeaders(): Record<string, string> | null {
    throw new Error('TODO(reto): buildHeaders');
  }
}

function parseExternalProduct(payload: unknown): Product {
  const candidate = unwrapProductRecord(payload);

  if (candidate === null) {
    throw new Error('El proveedor devolvió un producto con estructura inválida.');
  }

  const parsed = tryParseWithSchema(externalProductSchema, candidate);

  if (parsed.success) {
    try {
      return mapExternalProduct(parsed.value as ExternalProductDto);
    } catch {
      // Se intenta con el payload original si el esquema transforma su forma.
    }
  }

  return mapExternalProduct(candidate as ExternalProductDto);
}

function parseExternalProductPage(
  payload: unknown,
  query: ProductQuery,
): ProductPage {
  const normalized = parseJsonPayload(payload);
  const direct = tryParseWithSchema(externalProductPageSchema, normalized);

  if (direct.success) {
    try {
      return mapExternalProductPage(
        direct.value as ExternalProductPageDto,
        query,
        true,
      );
    } catch {
      // Se evalúa el envoltorio original antes de rechazar el payload.
    }
  }

  const candidate = unwrapPagePayload(normalized);

  if (candidate !== normalized) {
    const parsed = tryParseWithSchema(externalProductPageSchema, candidate);

    if (parsed.success) {
      try {
        return mapExternalProductPage(
          parsed.value as ExternalProductPageDto,
          query,
          true,
        );
      } catch {
        // La validación manual determina si la forma alternativa es usable.
      }
    }

    return mapExternalProductPage(
      candidate as ExternalProductPageDto,
      query,
      false,
    );
  }

  return mapExternalProductPage(
    normalized as ExternalProductPageDto,
    query,
    false,
  );
}

function mapExternalProduct(dto: ExternalProductDto): Product {
  const record = unwrapProductRecord(dto);

  if (record === null) {
    throw new Error('El producto externo no es un objeto.');
  }

  const id = readStringValue(record, PRODUCT_ID_KEYS);
  const name = readStringValue(record, PRODUCT_NAME_KEYS);
  const price = readNonNegativeNumber(record, PRODUCT_PRICE_KEYS);
  const stock = readNonNegativeInteger(record, PRODUCT_STOCK_KEYS);

  if (id === null || name === null || price === null || stock === null) {
    throw new Error(
      'El producto externo no contiene id, nombre, precio y stock válidos.',
    );
  }

  return { id, name, price, stock };
}

function mapExternalProductPage(
  dto: ExternalProductPageDto,
  query: ProductQuery,
  schemaValidated: boolean,
): ProductPage {
  const root: UnknownRecord | null = Array.isArray(dto)
    ? { items: dto as unknown[] }
    : asRecord(dto);

  if (root === null) {
    throw new Error('La página externa no es un objeto.');
  }

  const rawItems = findExternalItems(root);

  if (rawItems === null) {
    throw new Error('La página externa no contiene una colección de productos.');
  }

  const items = rawItems.map((item, index) => {
    try {
      return mapExternalProduct(item as ExternalProductDto);
    } catch (error) {
      throw new Error(
        `El producto externo de la posición ${index} es inválido.`,
        { cause: error },
      );
    }
  });

  const sources = collectPageSources(root);
  const page = readIntegerField(sources, PAGE_KEYS, 1);
  const pageSize = readIntegerField(sources, PAGE_SIZE_KEYS, 1);
  const total = readIntegerField(sources, TOTAL_KEYS, 0);

  if (!schemaValidated && (page === null || pageSize === null || total === null)) {
    throw new Error('La página externa no contiene metadatos de paginación válidos.');
  }

  return {
    items,
    page: page ?? query.page,
    pageSize: pageSize ?? query.pageSize,
    total: total ?? items.length,
  };
}

function unwrapProductRecord(value: unknown): UnknownRecord | null {
  let current = parseJsonPayload(value);

  for (let depth = 0; depth < 3; depth += 1) {
    if (!isRecord(current)) {
      return null;
    }

    if (hasAnyKey(current, PRODUCT_ID_KEYS) || hasAnyKey(current, PRODUCT_NAME_KEYS)) {
      return current;
    }

    const nested = readNestedRecord(current, [
      'product',
      'data',
      'item',
      'result',
    ]);

    if (nested === null) {
      return current;
    }

    current = nested;
  }

  return isRecord(current) ? current : null;
}

function unwrapPagePayload(payload: unknown): unknown {
  if (!isRecord(payload)) {
    return payload;
  }

  if (findExternalItems(payload) !== null) {
    return payload;
  }

  const data = payload.data;

  if (isRecord(data) && findExternalItems(data) !== null) {
    return data;
  }

  return payload;
}

function findExternalItems(root: UnknownRecord): unknown[] | null {
  for (const key of ITEM_COLLECTION_KEYS) {
    const value = root[key];

    if (Array.isArray(value)) {
      return value;
    }
  }

  const data = root.data;

  if (isRecord(data)) {
    for (const key of ITEM_COLLECTION_KEYS) {
      const value = data[key];

      if (Array.isArray(value)) {
        return value;
      }
    }
  }

  return null;
}

function collectPageSources(root: UnknownRecord): UnknownRecord[] {
  const sources: UnknownRecord[] = [];
  const add = (value: unknown): void => {
    if (isRecord(value) && !sources.includes(value)) {
      sources.push(value);
    }
  };

  add(root);
  add(root.pagination);
  add(root.meta);
  add(root.page);

  const data = root.data;

  if (isRecord(data)) {
    add(data);
    add(data.pagination);
    add(data.meta);
    add(data.page);

    const meta = data.meta;

    if (isRecord(meta)) {
      add(meta.pagination);
    }
  }

  const meta = root.meta;

  if (isRecord(meta)) {
    add(meta.pagination);
  }

  return sources;
}

function tryParseWithSchema(
  schema: unknown,
  payload: unknown,
): SchemaParseResult {
  try {
    return {
      success: true,
      value: parseWithSchema(schema, payload),
    };
  } catch {
    return { success: false };
  }
}

function parseWithSchema(schema: unknown, payload: unknown): unknown {
  if (typeof schema === 'function') {
    const result = (schema as (value: unknown) => unknown)(payload);

    if (typeof result === 'boolean') {
      if (!result) {
        throw new Error('El esquema externo rechazó el payload.');
      }

      return payload;
    }

    return result;
  }

  if (!isRecord(schema)) {
    throw new Error('El esquema externo no está disponible.');
  }

  if (typeof schema.safeParse === 'function') {
    const safeParse = schema.safeParse as (value: unknown) => unknown;
    const result = safeParse.call(schema, payload);

    if (isRecord(result) && 'success' in result) {
      if (result.success !== true) {
        throw new Error('El esquema externo rechazó el payload.');
      }

      return result.data;
    }

    return result;
  }

  if (typeof schema.parse === 'function') {
    const parse = schema.parse as (value: unknown) => unknown;
    return parse.call(schema, payload);
  }

  if (typeof schema.validate === 'function') {
    const validate = schema.validate as (value: unknown) => unknown;
    const result = validate.call(schema, payload);

    if (isRecord(result) && 'error' in result) {
      if (result.error !== null && result.error !== undefined) {
        throw result.error;
      }

      return 'value' in result ? result.value : payload;
    }

    return result;
  }

  throw new Error('El esquema externo no expone una operación de validación.');
}

function normalizeHttpResponse(response: unknown): NormalizedHttpResponse {
  if (!isRecord(response)) {
    return {
      status: 200,
      payload: parseJsonPayload(response),
    };
  }

  const status =
    readHttpStatus(response.status) ??
    readHttpStatus(response.statusCode) ??
    200;

  let payload: unknown;

  if (response.body !== undefined) {
    payload = response.body;
  } else if (response.data !== undefined) {
    payload = response.data;
  } else if (response.payload !== undefined) {
    payload = response.payload;
  } else {
    payload = response;
  }

  return {
    status,
    payload: parseJsonPayload(payload),
  };
}

function readHttpStatus(value: unknown): number | null {
  return typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= 100 &&
    value <= 599
    ? value
    : null;
}

function readStringValue(
  record: UnknownRecord,
  keys: readonly string[],
): string | null {
  for (const key of keys) {
    if (!hasOwn(record, key)) {
      continue;
    }

    const value = record[key];

    if (typeof value === 'string' && value.trim().length > 0) {
      return value;
    }
  }

  return null;
}

function readNonNegativeNumber(
  record: UnknownRecord,
  keys: readonly string[],
): number | null {
  for (const key of keys) {
    if (!hasOwn(record, key)) {
      continue;
    }

    const value = record[key];

    if (
      typeof value === 'number' &&
      Number.isFinite(value) &&
      value >= 0
    ) {
      return value;
    }
  }

  return null;
}

function readNonNegativeInteger(
  record: UnknownRecord,
  keys: readonly string[],
): number | null {
  for (const key of keys) {
    if (!hasOwn(record, key)) {
      continue;
    }

    const value = record[key];

    if (typeof value === 'number' && Number.isInteger(value) && value >= 0) {
      return value;
    }
  }

  return null;
}

function readIntegerField(
  sources: UnknownRecord[],
  keys: readonly string[],
  minimum: number,
): number | null {
  for (const source of sources) {
    for (const key of keys) {
      if (!hasOwn(source, key)) {
        continue;
      }

      const value = source[key];

      if (
        typeof value === 'number' &&
        Number.isInteger(value) &&
        value >= minimum
      ) {
        return value;
      }
    }
  }

  return null;
}

function readNestedRecord(
  record: UnknownRecord,
  keys: readonly string[],
): UnknownRecord | null {
  for (const key of keys) {
    const value = record[key];

    if (isRecord(value)) {
      return value;
    }
  }

  return null;
}

function hasAnyKey(
  record: UnknownRecord,
  keys: readonly string[],
): boolean {
  return keys.some((key) => hasOwn(record, key));
}

function hasOwn(record: UnknownRecord, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(record, key);
}

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null;
}

function asRecord(value: unknown): UnknownRecord | null {
  return isRecord(value) ? value : null;
}

function parseJsonPayload(payload: unknown): unknown {
  if (typeof payload !== 'string') {
    return payload;
  }

  const trimmed = payload.trim();

  if (!trimmed.startsWith('{') && !trimmed.startsWith('[')) {
    return payload;
  }

  try {
    return JSON.parse(trimmed) as unknown;
  } catch {
    return payload;
  }
}

function appendQuery(
  url: string,
  query?: Record<string, string | number>,
): string {
  if (query === undefined) {
    return url;
  }

  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(query)) {
    searchParams.set(key, String(value));
  }

  const serialized = searchParams.toString();

  if (serialized.length === 0) {
    return url;
  }

  return `${url}${url.includes('?') ? '&' : '?'}${serialized}`;
}

function resolveTimeoutMs(): number {
  const rawTimeout = process.env.CATALOG_TIMEOUT_MS;

  if (rawTimeout === undefined) {
    return DEFAULT_TIMEOUT_MS;
  }

  const parsed = Number(rawTimeout);

  return Number.isInteger(parsed) && parsed > 0
    ? parsed
    : DEFAULT_TIMEOUT_MS;
}

function createProviderStatusError(
  status: number,
  payload: unknown,
): Error {
  const error = new Error(
    `El proveedor del catálogo respondió con estado ${status}.`,
  );

  Object.assign(error, {
    status,
    responseBody: payload,
  });

  return error;
}

function createUnavailable(cause: unknown): CatalogUnavailableError {
  return new CatalogUnavailableError(undefined, cause);
}

function isNotFoundError(error: unknown, depth = 0): boolean {
  if (depth > 4 || error === null || error === undefined) {
    return false;
  }

  if (isRecord(error)) {
    if (
      readHttpStatus(error.status) === 404 ||
      readHttpStatus(error.statusCode) === 404
    ) {
      return true;
    }

    if (error.code === 'NOT_FOUND' || error.code === 'PRODUCT_NOT_FOUND') {
      return true;
    }

    const response = error.response;

    if (
      isRecord(response) &&
      (readHttpStatus(response.status) === 404 ||
        readHttpStatus(response.statusCode) === 404)
    ) {
      return true;
    }

    if (isNotFoundError(error.cause, depth + 1)) {
      return true;
    }
  }

  if (error instanceof CatalogUnavailableError) {
    return isNotFoundError(error.getInternalCause(), depth + 1);
  }

  return error instanceof Error && /\b404\b/.test(error.message);
}