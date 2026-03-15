import { config as defaultConfig } from 'common';

const defaultEnvConfig = {
  ...defaultConfig,
  URL_PREFIX: '/api',
  SESSION_SECRET: 'user',
};

export const config = (Object.keys(defaultEnvConfig) as (keyof typeof defaultEnvConfig)[]).reduce((accConfig, key) => {
  return { ...accConfig, [key]: process.env[key] ?? defaultEnvConfig[key] };
}, defaultEnvConfig);
