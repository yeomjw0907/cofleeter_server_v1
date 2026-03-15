import { ValidationPipe } from '@nestjs/common';
import { ValidationError } from 'class-validator';
import { ClientErrorWithAlert, ERROR_CODE } from './error.js';

export class CustomValidationPipe extends ValidationPipe {
  override createExceptionFactory() {
    return (errors: ValidationError[] = []) =>
      new ClientErrorWithAlert(this.flattenValidationErrors(errors).toString(), ERROR_CODE.VALIDATION_ERROR);
  }
}
