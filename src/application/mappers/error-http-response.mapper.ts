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