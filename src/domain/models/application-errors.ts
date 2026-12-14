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