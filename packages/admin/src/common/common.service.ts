import { Injectable, Provider } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { type CrudFilter, type CrudSort, type LogicalFilter } from '@refinedev/core';
import { ClientError, ERROR_CODE, TAdminChannel } from 'common';
import {
  Between,
  FindOptionsOrder,
  FindOptionsWhere,
  In,
  IsNull,
  LessThan,
  LessThanOrEqual,
  Like,
  MoreThan,
  MoreThanOrEqual,
  Not,
  ObjectLiteral,
  Repository,
} from 'typeorm';

// biome-ignore lint/complexity/noBannedTypes: <>
export function createCommonService<T extends Function>(
  adminChannel: TAdminChannel,
  entity: T,
  doNotReturnFields: (keyof T['prototype'])[],
): Provider {
  return {
    provide: adminChannel,
    useFactory: (repository: Repository<T>) => new CommonService(repository, doNotReturnFields),
    inject: [getRepositoryToken(entity)],
  };
}

@Injectable()
export class CommonService<T extends ObjectLiteral> {
  constructor(
    private readonly repository: Repository<T>,
    private readonly doNotReturnFields: (keyof T)[],
  ) {}

  logicalFilterToFindOption<T>(lf: LogicalFilter): FindOptionsWhere<T> | null {
    switch (lf.operator) {
      // equality
      case 'eq':
        return { [lf.field]: lf.value } as FindOptionsWhere<T>;
      case 'ne':
        return { [lf.field]: Not(lf.value) } as FindOptionsWhere<T>;

      // comparison
      case 'lt':
        return { [lf.field]: LessThan(lf.value) } as FindOptionsWhere<T>;
      case 'lte':
        return { [lf.field]: LessThanOrEqual(lf.value) } as FindOptionsWhere<T>;
      case 'gt':
        return { [lf.field]: MoreThan(lf.value) } as FindOptionsWhere<T>;
      case 'gte':
        return { [lf.field]: MoreThanOrEqual(lf.value) } as FindOptionsWhere<T>;

      // array / set
      case 'in':
      case 'ina':
        return { [lf.field]: In(Array.isArray(lf.value) ? lf.value : [lf.value]) } as FindOptionsWhere<T>;
      case 'nin':
      case 'nina':
        return { [lf.field]: Not(In(Array.isArray(lf.value) ? lf.value : [lf.value])) } as FindOptionsWhere<T>;

      // string contains variants
      case 'contains':
      case 'containss':
        return { [lf.field]: Like(`%${lf.value}%`) } as FindOptionsWhere<T>;
      case 'ncontains':
      case 'ncontainss':
        return { [lf.field]: Not(Like(`%${lf.value}%`)) } as FindOptionsWhere<T>;

      // startswith variants
      case 'startswith':
      case 'startswiths':
        return { [lf.field]: Like(`${lf.value}%`) } as FindOptionsWhere<T>;
      case 'nstartswith':
      case 'nstartswiths':
        return { [lf.field]: Not(Like(`${lf.value}%`)) } as FindOptionsWhere<T>;

      // endswith variants
      case 'endswith':
      case 'endswiths':
        return { [lf.field]: Like(`%${lf.value}`) } as FindOptionsWhere<T>;
      case 'nendswith':
      case 'nendswiths':
        return { [lf.field]: Not(Like(`%${lf.value}`)) } as FindOptionsWhere<T>;

      // between / not between
      case 'between':
        if (Array.isArray(lf.value) && lf.value.length === 2) {
          return { [lf.field]: Between(lf.value[0], lf.value[1]) } as FindOptionsWhere<T>;
        }
        return null;
      case 'nbetween':
        if (Array.isArray(lf.value) && lf.value.length === 2) {
          return { [lf.field]: Not(Between(lf.value[0], lf.value[1])) } as FindOptionsWhere<T>;
        }
        return null;

      // null checks
      case 'null':
        return { [lf.field]: IsNull() } as FindOptionsWhere<T>;
      case 'nnull':
        return { [lf.field]: Not(IsNull()) } as FindOptionsWhere<T>;

      // unknown operator
      default:
        return null;
    }
  }

  filtersToFindOptions<T>(filters: CrudFilter[]): FindOptionsWhere<T>[] {
    return filters.flatMap((filter) => {
      if (filter.operator === 'and' || filter.operator === 'or') {
        const nested = this.filtersToFindOptions<T>(filter.value);
        return filter.operator === 'and'
          ? nested.reduce<FindOptionsWhere<T>[]>(
              (acc, cur) => (acc.length === 0 ? [cur] : acc.map((item) => ({ ...item, ...cur }))),
              [],
            )
          : nested;
      }
      const option = this.logicalFilterToFindOption<T>(filter as LogicalFilter);
      return option ? [option] : [];
    });
  }

  async getList(
    offset: number,
    limit: number,
    sorters: CrudSort[],
    filters: CrudFilter[],
  ): Promise<{ data: T[]; totalCount: number }> {
    const whereOption = this.filtersToFindOptions(filters);
    const data = await this.repository.find({
      take: limit,
      order: sorters.reduce((acc, sorter) => ({ ...acc, [sorter.field]: sorter.order }), {} as FindOptionsOrder<T>),
      skip: offset,
      where: whereOption,
      loadEagerRelations: false,
    });
    data.forEach((item) => {
      this.doNotReturnFields.forEach((field) => {
        delete item[field];
      });
    });
    const totalCount = await this.repository.countBy(whereOption);
    return { data, totalCount };
  }

  async getOne(id: T['id']): Promise<T> {
    const data = await this.repository.findOneBy({ id });
    if (data === null) {
      throw new ClientError('no data', ERROR_CODE.CLIENT_ERROR);
    }
    this.doNotReturnFields.forEach((field) => {
      delete data[field];
    });
    return data;
  }

  async getMany(ids: T['id'][]): Promise<T[]> {
    const data = await this.repository.findBy({ id: In(ids) } as unknown as FindOptionsWhere<T>);
    this.doNotReturnFields.forEach((field) => {
      data.forEach((item) => {
        delete item[field];
      });
    });
    return data;
  }

  async update(id: T['id'], data: T, doNotUpdateFields: (keyof T)[]): Promise<T> {
    doNotUpdateFields.forEach((field) => {
      delete data[field];
    });
    await this.repository.save({ ...data, id });
    const updated = await this.repository.findOneBy({ id });
    if (updated === null) {
      throw new ClientError('no data', ERROR_CODE.CLIENT_ERROR);
    }
    this.doNotReturnFields.forEach((field) => {
      delete updated[field];
    });
    return updated;
  }

  async create(data: T): Promise<T> {
    // biome-ignore lint/complexity/useLiteralKeys: <>
    delete data['id'];
    const setting = await this.repository.save(data);
    this.doNotReturnFields.forEach((field) => {
      delete setting[field];
    });
    return setting;
  }

  async delete(id: T['id']): Promise<T> {
    const original = await this.repository.findOneBy({ id });
    if (original === null) {
      throw new ClientError('no data', ERROR_CODE.CLIENT_ERROR);
    }
    await this.repository.remove(original);
    this.doNotReturnFields.forEach((field) => {
      delete original?.[field];
    });
    return original;
  }
}
