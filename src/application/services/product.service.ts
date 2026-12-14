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