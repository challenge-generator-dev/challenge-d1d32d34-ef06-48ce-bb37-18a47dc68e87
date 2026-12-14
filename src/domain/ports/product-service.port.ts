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