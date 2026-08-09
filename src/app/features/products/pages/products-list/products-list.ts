import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { ProductsStore } from '../../state/products.store';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [],
  templateUrl: './products-list.html',
  styleUrl: './products-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductsList {

  private readonly store = inject(ProductsStore);

  readonly products = this.store.products;
  readonly loading = this.store.loading;
  readonly error = this.store.error;

  constructor() {
    this.store.loadProducts();
  }
}