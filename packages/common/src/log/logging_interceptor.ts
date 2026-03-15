import { type CallHandler, type ExecutionContext, Injectable, type NestInterceptor } from '@nestjs/common';
import type { Request } from 'express';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import type { IBaseSession } from '../constants.js';
import { ClientError, ClientErrorWithAlert, ERROR_CODE, type TErrorCode } from '../error.js';
import { LoggingService } from './logging.js';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  constructor(private readonly loggingService: LoggingService) {}

  private static readonly skipLogging = ['/health/readiness', '/health/liveness'];

  private getCommonFields({ body, url, session }: Request & { session: IBaseSession | undefined }, before: number) {
    const after = Date.now();
    const { password, old_password, new_password, ...rest } = body;
    return { latency: after - before, url, body: rest, user_id: session?.user_id };
  }

  intercept(context: ExecutionContext, next: CallHandler<{ error: TErrorCode }>): Observable<{ error: TErrorCode }> {
    const req = context.switchToHttp().getRequest<Request & { session: IBaseSession | undefined }>();
    if (LoggingInterceptor.skipLogging.includes(req.url)) {
      return next.handle();
    }
    const before = Date.now();
    return next.handle().pipe(
      // biome-ignore lint/suspicious/noExplicitAny: <>
      tap((res: any) => {
        this.loggingService.logInfo('', { ...this.getCommonFields(req, before), res_error: res?.error });
      }),
      catchError((err: Error) => {
        const errorCode = err instanceof ClientError ? err.code : ERROR_CODE.UNKNOWN_ERROR;
        if (err instanceof ClientErrorWithAlert || !(err instanceof ClientError)) {
          this.loggingService.logErrorWithAlert(err.message, {
            ...this.getCommonFields(req, before),
            res_error: errorCode,
            stack: err.stack ?? '',
          });
        } else {
          this.loggingService.logError(err.message, {
            ...this.getCommonFields(req, before),
            res_error: errorCode,
            stack: err.stack ?? '',
          });
        }
        return of({ error: errorCode });
      }),
    );
  }
}
