import dayjs from 'dayjs';
import { ValueTransformer } from 'typeorm';
import { TIMESTAMP_FORMAT } from '../constants.js';

export const timestampTransformer: ValueTransformer = {
  to: (entityValue: string): string => entityValue,
  from: (databaseValue: Date): string => dayjs(databaseValue).format(TIMESTAMP_FORMAT),
};

export const numberTransformer: ValueTransformer = {
  to: (entityValue: number): number => entityValue,
  from: (databaseValue: string): number => Number.parseInt(databaseValue, 10) || 0,
};

export const nullableNumberTransformer: ValueTransformer = {
  to: (entityValue: number | null): number | null => entityValue,
  from: (databaseValue: string | null): number | null =>
    databaseValue === null ? null : Number.parseInt(databaseValue, 10) || 0,
};

export const jsonTransformer: ValueTransformer = {
  // biome-ignore lint/suspicious/noExplicitAny: <>
  to: (entityValue: Record<string, any>): string => JSON.stringify(entityValue),
  // biome-ignore lint/suspicious/noExplicitAny: <>
  from: (databaseValue: string): Record<string, any> => JSON.parse(databaseValue),
};
