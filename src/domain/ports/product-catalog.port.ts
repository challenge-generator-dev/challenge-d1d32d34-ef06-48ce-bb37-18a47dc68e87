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