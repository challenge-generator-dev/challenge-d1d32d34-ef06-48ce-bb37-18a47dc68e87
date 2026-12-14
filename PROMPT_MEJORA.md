# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/infrastructure/http/routers/product.router.ts` — La pieza p1 (Definición de endpoints Express y validación de entradas HTTP, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/services/product.service.ts` — La pieza p2 (Casos de uso del catálogo independientes de HTTP y de infraestructura, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/mappers/error-http-response.mapper.ts` — La pieza p3 (Mapeo puro y sanitización de errores de aplicación, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/middlewares/error-handler.middleware.ts` — La pieza p4 (Middleware Express de manejo centralizado y seguro de errores, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/clients/http-product-catalog.client.ts` — La pieza p5 (Adaptación de un servicio HTTP externo, mapeo de DTO y traducción de fallos, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/validators/product-request.validator.ts` — absorbida: fuga de la pieza p1

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
Construir endpoints REST con validacion y manejo de errores (corrida e2e c1-1)

### Misión / candidato
Exponer el catalogo de productos

### Reto
- Tema: Construccion de APIs REST con Express
- Seniority: advanced-l2
- Tipo: practical
- Título: Desarrollo de API REST para catálogo de productos
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Definición de endpoints y validación básica — objetivo: Definir los endpoints necesarios para el catálogo de productos y aplicar validación básica a las entradas. — entregable (NO resolver): Definición de endpoints y validación básica implementada.
- Fase 2: Manejo centralizado de errores — objetivo: Implementar un manejo centralizado de errores para los endpoints del catálogo de productos. — entregable (NO resolver): Manejo centralizado de errores implementado en la API.
- Fase 3: Integración con servicio externo — objetivo: Integrar la API con un servicio externo que proporciona los datos del catálogo de productos. — entregable (NO resolver): API integrada con el servicio externo y capaz de manejar posibles fallos.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@types/supertest": "7.2.1",
    "express": "4.22.3",
    "supertest": "7.3.2",
    "tsx": "4.23.16",
    "zod": "4.6.7"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/domain/models/catalog.ts ===
export const DEFAULT_PAGE = 1;
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
}

export interface ProductQuery {
  page: number;
  pageSize: number;
}

export interface ProductPage {
  items: Product[];
  page: number;
  pageSize: number;
  total: number;
}

export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    candidate.id.trim().length > 0 &&
    typeof candidate.name === 'string' &&
    candidate.name.trim().length > 0 &&
    typeof candidate.price === 'number' &&
    Number.isFinite(candidate.price) &&
    candidate.price >= 0 &&
    typeof candidate.stock === 'number' &&
    Number.isInteger(candidate.stock) &&
    candidate.stock >= 0
  );
}

export function isProductQuery(value: unknown): value is ProductQuery {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.page === 'number' &&
    Number.isInteger(candidate.page) &&
    candidate.page >= DEFAULT_PAGE &&
    typeof candidate.pageSize === 'number' &&
    Number.isInteger(candidate.pageSize) &&
    candidate.pageSize >= 1 &&
    candidate.pageSize <= MAX_PAGE_SIZE
  );
}

// === ARCHIVO: src/domain/models/application-errors.ts ===
export interface InternalErrorContext {
  readonly cause?: unknown;
}

export type ValidationFieldDetail = string | readonly string[];
export type ValidationErrorDetails = Readonly<Record<string, ValidationFieldDetail>>;

export class ValidationError extends Error {
  readonly code = 'VALIDATION_ERROR';
  readonly details: ValidationErrorDetails;
  private readonly internalCause?: unknown;

  constructor(
    message: string,
    details: ValidationErrorDetails = {},
    context: InternalErrorContext = {},
  ) {
    super(message);
    this.name = 'ValidationError';
    this.details = details;
    this.internalCause = context.cause;
    Error.captureStackTrace(this, new.target);
  }

  getInternalCause(): unknown {
    return this.internalCause;
  }
}

export class ProductNotFoundError extends Error {
  readonly code = 'PRODUCT_NOT_FOUND';
  readonly productId: string;
  private readonly internalCause?: unknown;

  constructor(
    productId: string,
    message = `No existe un producto con el identificador "${productId}".`,
    context: InternalErrorContext = {},
  ) {
    super(message);
    this.name = 'ProductNotFoundError';
    this.productId = productId;
    this.internalCause = context.cause;
    Error.captureStackTrace(this, new.target);
  }

  getInternalCause(): unknown {
    return this.internalCause;
  }
}

export class CatalogUnavailableError extends Error {
  readonly code = 'CATALOG_UNAVAILABLE';
  private readonly internalCause?: unknown;

  constructor(
    message = 'El catálogo de productos no está disponible temporalmente.',
    causeOrOptions?: unknown,
  ) {
    super(message);
    this.name = 'CatalogUnavailableError';
    this.internalCause = extractInternalCause(causeOrOptions);
    Error.captureStackTrace(this, new.target);
  }

  getInternalCause(): unknown {
    return this.internalCause;
  }
}

export type ApplicationError =
  | ValidationError
  | ProductNotFoundError
  | CatalogUnavailableError;

export function isApplicationError(error: unknown): error is ApplicationError {
  return (
    error instanceof ValidationError ||
    error instanceof ProductNotFoundError ||
    error instanceof CatalogUnavailableError
  );
}

function extractInternalCause(candidate: unknown): unknown {
  if (candidate === undefined || candidate === null) {
    return undefined;
  }

  if (typeof candidate === 'object' && 'cause' in candidate) {
    return (candidate as InternalErrorContext).cause;
  }

  return candidate;
}

// === ARCHIVO: src/domain/models/http-error-response.ts ===
export interface HttpErrorDetail {
  code: string;
  message: string;
  details?: unknown;
}

export interface HttpErrorBody {
  error: HttpErrorDetail;
}

export interface HttpErrorResponse {
  status: number;
  body: HttpErrorBody;
}

export function createHttpErrorResponse(
  status: number,
  code: string,
  message: string,
  details?: unknown,
): HttpErrorResponse {
  const error: HttpErrorDetail = { code, message };

  if (details !== undefined) {
    error.details = details;
  }

  return {
    status,
    body: { error },
  };
}

export function isHttpErrorResponse(value: unknown): value is HttpErrorResponse {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  if (typeof candidate.status !== 'number' || !isHttpErrorBody(candidate.body)) {
    return false;
  }

  const error = candidate.body.error;

  return (
    typeof error.code === 'string' &&
    error.code.length > 0 &&
    typeof error.message === 'string' &&
    error.message.length > 0
  );
}

function isHttpErrorBody(value: unknown): value is HttpErrorBody {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  if (typeof candidate.error !== 'object' || candidate.error === null) {
    return false;
  }

  const error = candidate.error as Record<string, unknown>;
  return typeof error.code === 'string' && typeof error.message === 'string';
}

// === ARCHIVO: src/domain/ports/product-service.port.ts ===
import { Product, ProductPage, ProductQuery } from '../models/catalog';

export const PRODUCT_SERVICE_PORT = Symbol('ProductServicePort');

export interface ProductServicePort {
  listProducts(query: ProductQuery): Promise<ProductPage>;
  getProduct(productId: string): Promise<Product>;
}

export function isProductServicePort(value: unknown): value is ProductServicePort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.listProducts === 'function' &&
    typeof candidate.getProduct === 'function'
  );
}

export type ProductServiceFactory = () => ProductServicePort;

// === ARCHIVO: src/domain/ports/product-catalog.port.ts ===
import { Product, ProductPage, ProductQuery } from '../models/catalog';

export const PRODUCT_CATALOG_PORT = Symbol('ProductCatalogPort');

export interface ProductCatalogPort {
  listProducts(query: ProductQuery): Promise<ProductPage>;
  getProduct(productId: string): Promise<Product | null>;
}

export function isProductCatalogPort(value: unknown): value is ProductCatalogPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.listProducts === 'function' &&
    typeof candidate.getProduct === 'function'
  );
}

export type ProductCatalogFactory = () => ProductCatalogPort;

// === ARCHIVO: src/domain/ports/error-mapper.port.ts ===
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

// === ARCHIVO: src/infrastructure/http/routers/product.router.ts ===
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

// === ARCHIVO: src/application/services/product.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductNotFoundError } from '../../domain/models/application-errors';
import { Product, ProductPage, ProductQuery } from '../../domain/models/catalog';
import { ProductCatalogPort } from '../../domain/ports/product-catalog.port';
import { ProductServicePort } from '../../domain/ports/product-service.port';

export class ProductService implements ProductServicePort {
  constructor(private readonly productCatalog: ProductCatalogPort) {}

  async listProducts(query: ProductQuery): Promise<ProductPage> {
    throw new Error('TODO(reto): listProducts');
  }

  async getProduct(productId: string): Promise<Product> {
    throw new Error('TODO(reto): getProduct');
  }
}

// === ARCHIVO: src/application/mappers/error-http-response.mapper.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  CatalogUnavailableError,
  ProductNotFoundError,
  ValidationError,
} from '../../domain/models/application-errors';
import {
  createHttpErrorResponse,
  HttpErrorResponse,
} from '../../domain/models/http-error-response';

const CATALOG_UNAVAILABLE_MESSAGE =
  'El catálogo de productos no está disponible temporalmente.';
const INTERNAL_ERROR_MESSAGE = 'Ocurrió un error interno inesperado.';

export function mapErrorToHttpResponse(error: unknown): HttpErrorResponse {
  throw new Error('TODO(reto): mapErrorToHttpResponse');
}

// === ARCHIVO: src/infrastructure/http/middlewares/error-handler.middleware.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { ErrorRequestHandler } from 'express';
import type { HttpErrorResponse } from '../../../domain/models/http-error-response';
import type { ErrorMapperPort } from '../../../domain/ports/error-mapper.port';

export type ExpressErrorHandler = ErrorRequestHandler;

export function createErrorHandler(mapper: ErrorMapperPort): ExpressErrorHandler {
  throw new Error('TODO(reto): createErrorHandler');
}

// === ARCHIVO: src/infrastructure/http/clients/http-product-catalog.client.ts ===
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

// === ARCHIVO: src/acceptance/f1.test.ts ===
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

// === ARCHIVO: src/acceptance/f2.test.ts ===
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

// === ARCHIVO: src/acceptance/f3.test.ts ===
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

// === ARCHIVO: src/domain/ports/http-client.port.ts ===
/**
 * Puerto de salida para ejecutar peticiones HTTP contra el catálogo externo.
 *
 * El contrato distingue dos resultados posibles:
 * - Una respuesta HTTP recibida, sin importar su estado (2xx, 4xx o 5xx).
 * - Un fallo de transporte (red, DNS o timeout), que rechaza la promesa.
 *
 * Gracias a esa separación, los adaptadores pueden traducir los estados a
 * errores de aplicación sin capturar excepciones para los 4xx y 5xx.
 */

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS';

export type HttpQueryValue = string | number | boolean | null | undefined;

export interface HttpRequest {
  readonly method: HttpMethod;
  readonly url: string;
  readonly headers?: Readonly<Record<string, string>>;
  readonly query?: Readonly<Record<string, HttpQueryValue>>;
  readonly body?: unknown;
  readonly timeoutMs?: number;
}

export interface HttpResponse {
  readonly status: number;
  readonly headers: Readonly<Record<string, string>>;
  readonly body: unknown;
}

export interface HttpClient {
  request(request: HttpRequest): Promise<HttpResponse>;
}

// === ARCHIVO: src/infrastructure/http/dtos/external-product.dto.ts ===
import { z } from 'zod';

/**
 * Forma mínima que debe publicar el proveedor para un producto.
 *
 * El payload se valida antes de mapear al dominio: un producto incompleto,
 * con precio negativo o con stock fraccionario se rechaza en el borde y no
 * contamina los casos de uso.
 */
export const externalProductSchema = z.object({
  id: z
    .string({ invalid_type_error: 'El id del producto debe ser un texto.' })
    .trim()
    .min(1, 'El id del producto no puede estar vacío.'),
  name: z
    .string({ invalid_type_error: 'El nombre del producto debe ser un texto.' })
    .trim()
    .min(1, 'El nombre del producto no puede estar vacío.'),
  price: z
    .number({ invalid_type_error: 'El precio del producto debe ser numérico.' })
    .finite('El precio del producto debe ser un número finito.')
    .nonnegative('El precio del producto no puede ser negativo.'),
  stock: z
    .number({ invalid_type_error: 'El stock del producto debe ser numérico.' })
    .int('El stock del producto debe ser un número entero.')
    .nonnegative('El stock del producto no puede ser negativo.'),
});

/**
 * Envoltura paginada del proveedor.
 *
 * Se exige la colección y los metadatos de paginación para que el mapeo
 * posterior pueda construir una ProductPage sin inventar totales.
 */
export const externalProductPageSchema = z.object({
  items: z.array(externalProductSchema, {
    invalid_type_error: 'La respuesta paginada debe incluir una lista de productos.',
  }),
  page: z
    .number({ invalid_type_error: 'La página debe ser numérica.' })
    .int('La página debe ser un número entero.')
    .min(1, 'La página debe ser mayor o igual a 1.'),
  pageSize: z
    .number({ invalid_type_error: 'El tamaño de página debe ser numérico.' })
    .int('El tamaño de página debe ser un número entero.')
    .min(1, 'El tamaño de página debe ser mayor o igual a 1.'),
  total: z
    .number({ invalid_type_error: 'El total de productos debe ser numérico.' })
    .int('El total de productos debe ser un número entero.')
    .nonnegative('El total de productos no puede ser negativo.'),
});

export const externalProductCollectionSchema = z.array(externalProductSchema);

export type ExternalProductDto = z.infer<typeof externalProductSchema>;
export type ExternalProductPageDto = z.infer<typeof externalProductPageSchema>;
export type ExternalProductCollectionDto = z.infer<typeof externalProductCollectionSchema>;

// Alias explícitos para que los adaptadores nombren los esquemas según su uso.
export const externalProductDtoSchema = externalProductSchema;
export const externalProductPageDtoSchema = externalProductPageSchema;
export const productSchema = externalProductSchema;
export const productPageSchema = externalProductPageSchema;

// === ARCHIVO: src/infrastructure/http/clients/fetch-http-client.ts ===
import type {
  HttpClient,
  HttpRequest,
  HttpResponse,
} from '../../../domain/ports/http-client.port';

const DEFAULT_TIMEOUT_MS = 5000;
const JSON_CONTENT_TYPE = 'application/json';

export type HttpTransportErrorCode =
  | 'HTTP_TIMEOUT'
  | 'HTTP_NETWORK_ERROR'
  | 'HTTP_ABORTED';

/**
 * Falla de transporte: la petición no llegó a producir una respuesta HTTP.
 * Los estados 4xx/5xx NO se lanzan como excepción; se devuelven en HttpResponse
 * para que el adaptador de catálogo decida su significado de negocio.
 */
export class HttpTransportError extends Error {
  readonly code: HttpTransportErrorCode;
  readonly originalCause?: unknown;

  constructor(
    code: HttpTransportErrorCode,
    message: string,
    originalCause?: unknown,
  ) {
    super(message);
    this.name = 'HttpTransportError';
    this.code = code;

    if (originalCause !== undefined) {
      this.originalCause = originalCause;
    }

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class HttpTimeoutError extends HttpTransportError {
  readonly timeoutMs: number;

  constructor(timeoutMs: number, cause?: unknown) {
    super(
      'HTTP_TIMEOUT',
      `La petición HTTP superó el tiempo máximo de espera de ${timeoutMs} ms.`,
      cause,
    );
    this.name = 'HttpTimeoutError';
    this.timeoutMs = timeoutMs;
  }
}

export class HttpNetworkError extends HttpTransportError {
  constructor(message: string, cause?: unknown) {
    super('HTTP_NETWORK_ERROR', message, cause);
    this.name = 'HttpNetworkError';
  }
}

export interface FetchHttpClientOptions {
  timeoutMs?: number;
  defaultHeaders?: Record<string, string>;
}

interface NormalizedRequest {
  method: string;
  url: string;
  headers: Record<string, string>;
  query?: Record<string, unknown>;
  body?: unknown;
  timeoutMs?: number;
  signal?: AbortSignal;
}

/**
 * Cliente HTTP de infraestructura basado en fetch nativo de Node 22.
 * Aplica timeout por AbortController, serializa JSON, anexa query params y
 * diferencia los fallos de transporte: timeout, cancelación y red.
 */
export class FetchHttpClient implements HttpClient {
  private readonly defaultTimeoutMs: number;
  private readonly defaultHeaders: Record<string, string>;

  constructor(options: number | FetchHttpClientOptions = {}) {
    if (typeof options === 'number') {
      this.defaultTimeoutMs = normalizeTimeout(options);
      this.defaultHeaders = { accept: JSON_CONTENT_TYPE };
      return;
    }

    this.defaultTimeoutMs = normalizeTimeout(options.timeoutMs);
    this.defaultHeaders = {
      accept: JSON_CONTENT_TYPE,
      ...(options.defaultHeaders ?? {}),
    };
  }

  async request(request: HttpRequest): Promise<HttpResponse> {
    const normalized = this.normalizeRequest(request);
    const url = this.buildRequestUrl(normalized.url, normalized.query);
    const headers = { ...normalized.headers };
    const body = this.serializeBody(normalized.body, headers);
    const timeoutMs = this.resolveTimeout(normalized.timeoutMs);
    const controller = new AbortController();
    let timedOut = false;

    const timeoutHandle = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);

    const detachExternalSignal = this.linkExternalSignal(
      normalized.signal,
      controller,
    );

    try {
      const init: RequestInit = {
        method: normalized.method,
        headers,
        signal: controller.signal,
      };

      if (
        body !== undefined &&
        normalized.method !== 'GET' &&
        normalized.method !== 'HEAD'
      ) {
        init.body = body;
      }

      const response = await fetch(url, init);
      const payload = await this.parseResponseBody(response);

      return {
        status: response.status,
        headers: this.readHeaders(response.headers),
        body: payload,
      } as unknown as HttpResponse;
    } catch (error) {
      if (error instanceof HttpTransportError) {
        throw error;
      }

      if (timedOut) {
        throw new HttpTimeoutError(timeoutMs, error);
      }

      if (this.isAbortError(error)) {
        throw new HttpTransportError(
          'HTTP_ABORTED',
          'La petición HTTP fue cancelada antes de completarse.',
          error,
        );
      }

      throw new HttpNetworkError(
        this.describeTransportFailure(url, error),
        error,
      );
    } finally {
      clearTimeout(timeoutHandle);
      detachExternalSignal();
    }
  }

  /** Alias para consumidores que nombran la operación como envío. */
  async send(request: HttpRequest): Promise<HttpResponse> {
    return this.request(request);
  }

  /** Alias para consumidores que nombran la operación como ejecución. */
  async execute(request: HttpRequest): Promise<HttpResponse> {
    return this.request(request);
  }

  private normalizeRequest(request: HttpRequest): NormalizedRequest {
    const source = request as unknown as Record<string, unknown>;
    const rawUrl = typeof source.url === 'string' ? source.url.trim() : '';

    if (rawUrl.length === 0) {
      throw new TypeError('La petición HTTP requiere una URL no vacía.');
    }

    const method =
      typeof source.method === 'string' && source.method.trim().length > 0
        ? source.method.trim().toUpperCase()
        : 'GET';

    return {
      method,
      url: rawUrl,
      headers: this.mergeHeaders(source.headers),
      query: this.isRecord(source.query) ? source.query : undefined,
      body: source.body,
      timeoutMs:
        typeof source.timeoutMs === 'number' ? source.timeoutMs : undefined,
      signal: this.isAbortSignal(source.signal) ? source.signal : undefined,
    };
  }

  private mergeHeaders(rawHeaders: unknown): Record<string, string> {
    const headers: Record<string, string> = { ...this.defaultHeaders };

    if (!this.isRecord(rawHeaders)) {
      return headers;
    }

    for (const [key, value] of Object.entries(rawHeaders)) {
      if (value === undefined || value === null) {
        continue;
      }

      headers[key] = String(value);
    }

    return headers;
  }

  private buildRequestUrl(
    url: string,
    query?: Record<string, unknown>,
  ): string {
    if (query === undefined) {
      return url;
    }

    const params = new URLSearchParams();

    for (const [key, value] of Object.entries(query)) {
      if (Array.isArray(value)) {
        for (const item of value) {
          if (item !== undefined && item !== null) {
            params.append(key, String(item));
          }
        }
        continue;
      }

      if (value !== undefined && value !== null) {
        params.append(key, String(value));
      }
    }

    const serialized = params.toString();
    if (serialized.length === 0) {
      return url;
    }

    return `${url}${url.includes('?') ? '&' : '?'}${serialized}`;
  }

  private serializeBody(
    body: unknown,
    headers: Record<string, string>,
  ): string | undefined {
    if (body === undefined || body === null) {
      return undefined;
    }

    if (typeof body === 'string') {
      return body;
    }

    if (!this.hasHeader(headers, 'content-type')) {
      headers['content-type'] = JSON_CONTENT_TYPE;
    }

    const serialized: string | undefined = JSON.stringify(body);
    return serialized === undefined ? undefined : serialized;
  }

  private async parseResponseBody(response: Response): Promise<unknown> {
    if (response.status === 204 || response.status === 205) {
      return null;
    }

    const text = await response.text();
    if (text.trim().length === 0) {
      return null;
    }

    try {
      return JSON.parse(text) as unknown;
    } catch {
      return text;
    }
  }

  private readHeaders(headers: Headers): Record<string, string> {
    const result: Record<string, string> = {};

    headers.forEach((value, key) => {
      result[key] = value;
    });

    return result;
  }

  private resolveTimeout(timeoutMs?: number): number {
    return normalizeTimeout(timeoutMs ?? this.defaultTimeoutMs);
  }

  private linkExternalSignal(
    signal: AbortSignal | undefined,
    controller: AbortController,
  ): () => void {
    if (signal === undefined) {
      return () => undefined;
    }

    if (signal.aborted) {
      controller.abort();
      return () => undefined;
    }

    const onAbort = (): void => controller.abort();
    signal.addEventListener('abort', onAbort, { once: true });

    return () => signal.removeEventListener('abort', onAbort);
  }

  private isAbortError(error: unknown): boolean {
    if (typeof error !== 'object' || error === null) {
      return false;
    }

    const candidate = error as { name?: unknown; code?: unknown };

    return (
      candidate.name === 'AbortError' ||
      candidate.code === 'ABORT_ERR' ||
      candidate.code === 20
    );
  }

  private hasHeader(headers: Record<string, string>, name: string): boolean {
    const target = name.toLowerCase();

    return Object.keys(headers).some((key) => key.toLowerCase() === target);
  }

  private describeTransportFailure(url: string, error: unknown): string {
    const detail = error instanceof Error ? error.message : String(error);

    return `No fue posible completar la petición HTTP hacia ${url}: ${detail}`;
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }

  private isAbortSignal(value: unknown): value is AbortSignal {
    return (
      typeof value === 'object' &&
      value !== null &&
      typeof (value as { addEventListener?: unknown }).addEventListener ===
        'function'
    );
  }
}

function normalizeTimeout(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
    ? Math.floor(value)
    : DEFAULT_TIMEOUT_MS;
}

// === ARCHIVO: src/infrastructure/http/validators/product-request.validator.ts ===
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

// === ARCHIVO: src/infrastructure/config/app-config.ts ===
export interface AppConfig {
  readonly port: number;
  readonly catalogBaseUrl: string;
  readonly catalogTimeoutMs: number;
  readonly catalogApiKey?: string;
}

export const DEFAULT_PORT = 3000;
export const DEFAULT_CATALOG_BASE_URL = 'http://localhost:3001';
export const DEFAULT_CATALOG_TIMEOUT_MS = 5_000;

const MAX_PORT = 65_535;
const MAX_TIMEOUT_MS = 2_147_483_647;

export class AppConfigError extends Error {
  readonly issues: readonly string[];

  constructor(issues: readonly string[]) {
    super(`Configuración inválida: ${issues.join(' ')}`);
    this.name = 'AppConfigError';
    this.issues = Object.freeze([...issues]);
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export { AppConfigError as ConfigurationError };

type Environment = Readonly<Record<string, string | undefined>>;

function readValue(environment: Environment, key: string): string | undefined {
  const value = environment[key]?.trim();
  return value === undefined || value.length === 0 ? undefined : value;
}

function parsePort(rawValue: string | undefined, issues: string[]): number {
  if (rawValue === undefined) {
    return DEFAULT_PORT;
  }

  if (!/^\d+$/.test(rawValue)) {
    issues.push('PORT debe ser un número entero entre 1 y 65535.');
    return DEFAULT_PORT;
  }

  const port = Number(rawValue);
  if (!Number.isSafeInteger(port) || port < 1 || port > MAX_PORT) {
    issues.push('PORT debe ser un número entero entre 1 y 65535.');
    return DEFAULT_PORT;
  }

  return port;
}

function parseTimeout(rawValue: string | undefined, issues: string[]): number {
  if (rawValue === undefined) {
    return DEFAULT_CATALOG_TIMEOUT_MS;
  }

  if (!/^\d+$/.test(rawValue)) {
    issues.push('CATALOG_TIMEOUT_MS debe ser un entero positivo expresado en milisegundos.');
    return DEFAULT_CATALOG_TIMEOUT_MS;
  }

  const timeoutMs = Number(rawValue);
  if (
    !Number.isSafeInteger(timeoutMs) ||
    timeoutMs < 1 ||
    timeoutMs > MAX_TIMEOUT_MS
  ) {
    issues.push(
      `CATALOG_TIMEOUT_MS debe estar entre 1 y ${MAX_TIMEOUT_MS} milisegundos.`,
    );
    return DEFAULT_CATALOG_TIMEOUT_MS;
  }

  return timeoutMs;
}

function parseCatalogBaseUrl(
  rawValue: string | undefined,
  issues: string[],
): string {
  const configuredValue = rawValue ?? DEFAULT_CATALOG_BASE_URL;
  let parsedUrl: URL;

  try {
    parsedUrl = new URL(configuredValue);
  } catch {
    issues.push('CATALOG_BASE_URL debe ser una URL absoluta válida.');
    return DEFAULT_CATALOG_BASE_URL;
  }

  if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
    issues.push('CATALOG_BASE_URL debe utilizar el protocolo HTTP o HTTPS.');
    return DEFAULT_CATALOG_BASE_URL;
  }

  if (parsedUrl.username.length > 0 || parsedUrl.password.length > 0) {
    issues.push('CATALOG_BASE_URL no debe incluir credenciales; use CATALOG_API_KEY.');
    return DEFAULT_CATALOG_BASE_URL;
  }

  if (parsedUrl.search.length > 0 || parsedUrl.hash.length > 0) {
    issues.push('CATALOG_BASE_URL no debe incluir query string ni fragmento.');
    return DEFAULT_CATALOG_BASE_URL;
  }

  return parsedUrl.toString().replace(/\/+$/, '');
}

function parseApiKey(
  rawValue: string | undefined,
  issues: string[],
): string | undefined {
  if (rawValue === undefined) {
    return undefined;
  }

  if (/[\u0000-\u001f\u007f]/.test(rawValue)) {
    issues.push('CATALOG_API_KEY contiene caracteres de control no permitidos.');
    return undefined;
  }

  return rawValue;
}

export function loadAppConfig(
  environment: Environment = process.env,
): AppConfig {
  const issues: string[] = [];
  const port = parsePort(readValue(environment, 'PORT'), issues);
  const catalogBaseUrl = parseCatalogBaseUrl(
    readValue(environment, 'CATALOG_BASE_URL'),
    issues,
  );
  const catalogTimeoutMs = parseTimeout(
    readValue(environment, 'CATALOG_TIMEOUT_MS'),
    issues,
  );
  const catalogApiKey = parseApiKey(
    readValue(environment, 'CATALOG_API_KEY'),
    issues,
  );

  if (issues.length > 0) {
    throw new AppConfigError(issues);
  }

  const config: AppConfig = {
    port,
    catalogBaseUrl,
    catalogTimeoutMs,
    ...(catalogApiKey === undefined ? {} : { catalogApiKey }),
  };

  return Object.freeze(config);
}

export const loadConfig = loadAppConfig;
export const readAppConfig = loadAppConfig;
export const getAppConfig = loadAppConfig;

export default loadAppConfig;

// === ARCHIVO: src/app.ts ===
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

// === ARCHIVO: src/server.ts ===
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

// === ARCHIVO: src/main.ts ===
import type { Server } from 'node:http';

import { startServer } from './server';

const FORCED_SHUTDOWN_TIMEOUT_MS = 10_000;

async function bootstrap(): Promise<void> {
  const server = await startServer();

  console.log('[server] API de catálogo escuchando en ' + resolveListeningUrl(server));

  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    console.log('[server] Señal ' + signal + ' recibida; cerrando el servidor HTTP.');

    const forcedShutdown = setTimeout(() => {
      console.error('[server] El cierre ordenado excedió el tiempo límite.');
      process.exit(1);
    }, FORCED_SHUTDOWN_TIMEOUT_MS);
    forcedShutdown.unref();

    server.close((error) => {
      clearTimeout(forcedShutdown);

      if (error !== undefined) {
        console.error('[server] Error al cerrar el servidor HTTP.', error);
        process.exit(1);
        return;
      }

      console.log('[server] Servidor HTTP detenido.');
      process.exit(0);
    });
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

function resolveListeningUrl(server: Server): string {
  const address = server.address();

  if (address === null) {
    return 'una dirección no disponible';
  }

  if (typeof address === 'string') {
    return address;
  }

  const host = address.address === '::' || address.address === '0.0.0.0'
    ? 'localhost'
    : address.address;

  return 'http://' + host + ':' + String(address.port);
}

void bootstrap().catch((error: unknown) => {
  console.error('[server] No fue posible iniciar la aplicación.', error);
  process.exitCode = 1;
});
```
