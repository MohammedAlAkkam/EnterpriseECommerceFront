 import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ApiConfig } from '../../../core/config/api.config';
import { ProductResponse } from '../models/product-response.model';

@Injectable({
  providedIn: 'root'
})
export class ProductsApi {

  private readonly http = inject(HttpClient);

  getProducts(): Observable<ProductResponse> {
    return this.http.get<ProductResponse>(
      ApiConfig.products
    );
  }
}