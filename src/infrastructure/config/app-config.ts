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