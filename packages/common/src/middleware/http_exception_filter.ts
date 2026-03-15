import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import type { Response } from 'express';
import { ERROR_CODE } from '../error.js';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status: HttpStatus = exception.getStatus();

    if (status === HttpStatus.UNAUTHORIZED || status === HttpStatus.FORBIDDEN) {
      response.status(HttpStatus.OK).json({
        error: ERROR_CODE.UNAUTHORIZED,
        status_code: status,
      });
      return;
    }

    response.status(HttpStatus.OK).json({
      error: ERROR_CODE.HTTP_ERROR,
      status_code: status,
    });
  }
}
