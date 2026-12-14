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