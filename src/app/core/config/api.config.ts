import { environment } from '../../../environments/environment';
console.log('Environment object:', environment);
export const ApiConfig = {
  baseUrl: environment.apiUrl,              // الآن ستكون قيمتها 'https://dummyjson.com'
  products: `${environment.apiUrl}/products` // الآن ستكون 'https://dummyjson.com/products'
};