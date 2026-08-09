import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthStorage } from '../../auth/storage/auth-storage';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const storage = inject(AuthStorage);

  const token = storage.getAccessToken();

  if (!token) {
    return next(req);
  }

  const clonedRequest = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  return next(clonedRequest);
};