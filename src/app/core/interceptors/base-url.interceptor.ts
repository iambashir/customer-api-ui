import { HttpInterceptorFn } from '@angular/common/http';

const BASE_URL = 'https://localhost:7150';

export const baseUrlInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith('http')) {
    const url = req.url.startsWith('/') ? req.url : `/${req.url}`;
    return next(req.clone({ url: `${BASE_URL}${url}` }));
  }
  return next(req);
};