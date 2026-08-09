import { Injectable, inject, signal } from '@angular/core';

import { ProductsApi } from '../api/products-api.service';
import { Product } from '../models/product.model';
import { ProductMapper } from '../mappers/product.mapper';

@Injectable({
  providedIn: 'root'
})
export class ProductsStore {

  private readonly api = inject(ProductsApi);

  readonly products = signal<Product[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  loadProducts(): void {

    this.loading.set(true);
    this.error.set(null);

    this.api.getProducts().subscribe({

      next: response => {

        const products = response.products.map(
          ProductMapper.fromApi
        );

        this.products.set(products);
        this.loading.set(false);

      },

      error: () => {

        this.error.set('Failed to load products');
        this.loading.set(false);

      }

    });
  }
}