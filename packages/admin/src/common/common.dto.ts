import { type CrudFilter, type CrudSort } from '@refinedev/core';
import { IsInt, IsObject, IsString } from 'class-validator';
import { BaseResponse } from 'common';

export class GetListBody {
  @IsObject({ each: true })
  readonly filters: CrudFilter[];
  @IsObject({ each: true })
  readonly sorters: CrudSort[];
  @IsInt()
  readonly offset: number;
  @IsInt()
  readonly limit: number;
}
export class GetListResponse<T> extends BaseResponse {
  readonly data: T[];
  readonly total_count: number;
}

export class GetOneBody {
  @IsString()
  readonly id: string;
}
export class GetOneResponse<T> extends BaseResponse {
  readonly data: T;
}
export class GetManyBody {
  @IsInt({ each: true })
  readonly ids: number[];
}
export class GetManyResponse<T> extends BaseResponse {
  readonly data: T[];
}
export class UpdateBody<T> {
  @IsString()
  readonly id: string;
  @IsObject()
  readonly data: T;
}
export class UpdateResponse<T> extends BaseResponse {
  readonly data: T;
}
export class CreateBody<T> {
  @IsObject()
  readonly data: T;
}
export class CreateResponse<T> extends BaseResponse {
  readonly data: T;
}
export class DeleteBody {
  @IsString()
  readonly id: string;
}
export class DeleteResponse<T> extends BaseResponse {
  readonly data: T;
}
