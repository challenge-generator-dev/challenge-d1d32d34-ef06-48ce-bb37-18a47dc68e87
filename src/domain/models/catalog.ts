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