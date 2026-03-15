/** biome-ignore-all lint/suspicious/noExplicitAny: <> */
/** biome-ignore-all lint/complexity/noBannedTypes: <> */
import {
  BaseKey,
  CreateParams,
  DataProvider,
  DeleteOneParams,
  GetListParams,
  GetManyParams,
  GetOneParams,
  UpdateParams,
} from '@refinedev/core';
import callApi from './api.js';

export const dataProvider: DataProvider = {
  getList: async <T>({ resource, pagination, filters, sorters }: GetListParams) => {
    const { currentPage = 1, pageSize = 10 } = pagination ?? {};
    const query = { offset: (currentPage - 1) * pageSize, limit: pageSize, sorters, filters };
    const { data, total_count } = await callApi<
      { offset: number; limit: number; sorters: typeof sorters; filters: typeof filters },
      { error: number; data: T[]; total_count: number }
    >(`/${resource}/get_list`, query);

    return { data, total: total_count };
  },

  getMany: async <T>({ resource, ids }: GetManyParams) => {
    const { data } = await callApi<{ ids: BaseKey[] }, { error: number; data: T[] }>(`/${resource}/get_many`, { ids });
    return { data };
  },

  create: async <T, U>({ resource, variables }: CreateParams<U>) => {
    const { data } = await callApi<{ data: U }, { error: number; data: T }>(`/${resource}/create`, {
      data: variables,
    });
    return { data };
  },

  update: async <T, U>({ resource, id, variables }: UpdateParams<U>) => {
    const { data } = await callApi<{ id: BaseKey; data: U }, { error: number; data: T }>(`/${resource}/update`, {
      id,
      data: variables,
    });
    return { data };
  },

  getOne: async <T>({ resource, id }: GetOneParams) => {
    const { data } = await callApi<{ id: BaseKey }, { error: number; data: T }>(`/${resource}/get_one`, { id });
    return { data };
  },

  deleteOne: async <T, U = {}>({ resource, id }: DeleteOneParams<U>) => {
    const { data } = await callApi<{ id: BaseKey }, { error: number; data: T }>(`/${resource}/delete`, {
      id: id.toString(),
    });
    return { data };
  },
  getApiUrl: () => window.location.hostname,
};
