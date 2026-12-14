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