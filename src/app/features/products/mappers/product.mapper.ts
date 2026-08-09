import { Product } from '../models/product.model';

export class ProductMapper {

  static fromApi(product: Product): Product {
    return {
      ...product
    };
  }

}