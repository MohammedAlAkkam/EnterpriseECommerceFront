  import { Injectable, inject } from '@angular/core';
  import { HttpClient } from '@angular/common/http';
  import { environment } from '../../../../environments/environment';
  import { Product } from '../models/product.model';
import { ApiConfig } from '../../../core/config/api.config';


  @Injectable({
    providedIn: 'root'
  })
  export class ProductService {

    private http = inject(HttpClient);

    getProducts() {
      return this.http.get<{ products: Product[] }>(
    ApiConfig.products
);
    }

  }