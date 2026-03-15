import { type CallHandler, type ExecutionContext, Injectable, type NestInterceptor } from '@nestjs/common';
import type { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import type { TErrorCode } from '../error.js';

@Injectable()
export class CommonResponseInterceptor implements NestInterceptor {
  intercept(_context: ExecutionContext, next: CallHandler): Observable<{ error: TErrorCode }> {
    return next.handle().pipe(
      map<{ error: TErrorCode }, { error: TErrorCode }>((response) => {
        return { ...response, common: { server_timestamp: Date.now() } };
      }),
    );
  }
}
