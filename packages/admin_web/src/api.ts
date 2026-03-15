import axios from 'axios';

class ApiError extends Error {
  code: number;
  constructor(message: string, code: number) {
    super(message);
    this.code = code;
  }
}

// biome-ignore lint/suspicious/noExplicitAny: <>
const callApi = async <U extends Record<string, any> | FormData, T extends { error: number }>(
  url: `/${string}`,
  body: U,
  reload = false,
): Promise<T> => {
  const prefix = '/admin_api';
  const response = await axios.post<T>(`${prefix}${url}`, body, {
    headers: { 'Content-Type': 'application/json' },
  });
  const data = response.data;
  if (response.status !== 200 && response.status !== 201) {
    alert(`Failed! Error: ${response.status} - ${response.statusText}`);
    throw new Error();
  }
  if (data.error !== 1) {
    throw new ApiError(`Error Code: ${data.error}`, data.error);
  }
  if (reload) {
    location.reload();
  }
  return data;
};
export default callApi;
