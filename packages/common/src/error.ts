export const ERROR_CODE = {
  OK: 1,
  CLIENT_ERROR: 2,
  UNKNOWN_ERROR: 3,
  HTTP_ERROR: 4,
  SERVER_ERROR: 5,
  UNAUTHORIZED: 6,
  VALIDATION_ERROR: 7,
  EMAIL_NOT_FOUND: 8,
  PASSWORD_INCORRECT: 9,
  NO_USER: 10,
  WRONG_CODE: 11,
  USER_NOT_DISABLED: 12,
  DIVIDE_BY_ZERO: 13,
  NO_SHIP_TYPE: 14,
  NO_FUEL_TYPE: 15,
} as const;

export type TErrorCode = (typeof ERROR_CODE)[keyof typeof ERROR_CODE];

export class BaseResponse {
  readonly error: TErrorCode;
}

export class ClientError extends Error {
  readonly code: TErrorCode;

  constructor(errorMessage: string, errorCode: TErrorCode) {
    super(errorMessage);
    this.code = errorCode;
  }
}

export class ClientErrorWithAlert extends ClientError {
  readonly alert = true;
}
