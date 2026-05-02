import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error) => {
      let errorMsg = 'An unknown error occurred!';
      if (error.error instanceof ErrorEvent) {
        errorMsg = `Client Error: ${error.error.message}`;
      } else if (error.status) {
        errorMsg = `Server Error ${error.status}: ${error.error?.message || error.message}`;
      }
      console.error(errorMsg);
      alert(errorMsg);   // simple user feedback (you can replace with toast later)
      return throwError(() => new Error(errorMsg));
    })
  );
};