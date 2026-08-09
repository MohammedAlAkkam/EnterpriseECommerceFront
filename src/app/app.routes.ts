import { Routes } from '@angular/router';
import { MainLayout } from './core/layout/main-layout/main-layout';
import { ProductsList } from './features/products/pages/products-list/products-list';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        component: ProductsList
      }
    ]
  }
];