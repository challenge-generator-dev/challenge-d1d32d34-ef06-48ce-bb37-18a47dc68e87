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