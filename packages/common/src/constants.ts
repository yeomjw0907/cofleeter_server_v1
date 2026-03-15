import type { Request } from 'express';
import type { Session } from 'express-session';

export const BUCKET_DIRECTORY = {} as const;
export type TBucketDirectory = (typeof BUCKET_DIRECTORY)[keyof typeof BUCKET_DIRECTORY];

export const TIMESTAMP_FORMAT = 'YYYY-MM-DDTHH:mm:ss.sss';
export const DATE_FORMAT = 'YYYY-MM-DD';

export interface IBaseSession extends Session {
  user_id: number;
}
export interface IUserSession extends IBaseSession {}
export interface IAdminSession extends IBaseSession {}

export interface IBaseRequest extends Request {
  session: IBaseSession;
}
export interface IUserReq extends IBaseRequest {
  session: IUserSession;
}
export interface IAdminReq extends IBaseRequest {
  session: IAdminSession;
}

export const EMAIL_TYPE = {
  REGISTER: 0,
  FIND_PASSWORD: 1,
} as const;
export type TEmailType = (typeof EMAIL_TYPE)[keyof typeof EMAIL_TYPE];

export const ADMIN_CHANNEL = {
  USER: 'user',
  ADMIN: 'admin',
  FUEL: 'fuel',
  CII_FUEL: 'cii_fuel',
  SHIP: 'ship',
} as const;
export type TAdminChannel = (typeof ADMIN_CHANNEL)[keyof typeof ADMIN_CHANNEL];

// --- EU-ETS & FuelEU Maritime ---
export const GWP100 = {
  CO2: 1,
  CH4: 25,
  N2O: 298,
} as const;
export const EUA_COST = 70;
export const EUR_TO_USD = 1.1;
export const TARGET_GHGIE = [
  { year: 2024, value: 91.16 },
  { year: 2025, value: 89.3368 },
  { year: 2030, value: 85.6904 },
  { year: 2035, value: 77.9418 },
  { year: 2040, value: 62.9004 },
  { year: 2045, value: 34.6408 },
  { year: 2050, value: 18.232 },
] as const;

// --- IMO CII ---
export const REDUCTION_FACTOR = [
  { year: 2020, factor: 1 },
  { year: 2021, factor: 2 },
  { year: 2022, factor: 3 },
  { year: 2023, factor: 5 },
  { year: 2024, factor: 7 },
  { year: 2025, factor: 9 },
  { year: 2026, factor: 11 },
  { year: 2027, factor: 13.6 },
  { year: 2028, factor: 16.3 },
  { year: 2029, factor: 18.9 },
  { year: 2030, factor: 21.5 },
  { year: 2031, factor: 23.5 },
  { year: 2032, factor: 25.5 },
  { year: 2033, factor: 27.5 },
  { year: 2034, factor: 29.5 },
  { year: 2035, factor: 31.5 },
  { year: 2036, factor: 33.5 },
  { year: 2037, factor: 35.5 },
  { year: 2038, factor: 37.5 },
  { year: 2039, factor: 39.5 },
  { year: 2040, factor: 41.5 },
  { year: 2041, factor: 43.5 },
  { year: 2042, factor: 45.5 },
  { year: 2043, factor: 47.5 },
  { year: 2044, factor: 49.5 },
  { year: 2045, factor: 51.5 },
  { year: 2046, factor: 53.5 },
  { year: 2047, factor: 55.5 },
  { year: 2048, factor: 57.5 },
  { year: 2049, factor: 59.5 },
  { year: 2050, factor: 61.5 },
] as const;

export const CII_OTHER_FUEL_TYPE = -1;
