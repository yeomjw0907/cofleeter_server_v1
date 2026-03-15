const defaultEnvConfig = {
  PORT: '3000',
  APP_NAME: 'HD',
  ENV: 'LOCAL',

  STORAGE_TYPE: 'LOCAL',
  BUCKET_NAME: 'bucket',
  CDN_BASE_URL: 'http://localhost:3000',
  STORAGE_REGION: 'ap-northeast-2',

  EMAIL_REGION: 'ap-northeast-2',
  EMAIL_TYPE: 'LOCAL',
  EMAIL_DOMAIN: 'example.com',
  EMAIL_SENDER: 'admin',

  DATABASE_HOST: 'mysql',
  DATABASE_PORT: '3306',
  DATABASE_NAME: 'service_db',
  DATABASE_USERNAME: 'root',
  DATABASE_PASSWORD: 'password',

  URL_PREFIX: '/api',
  ROOT_DIR: '/ROOT',

  REDIS_HOST: 'redis',
  REDIS_PORT: '6379',
};

export const config = (Object.keys(defaultEnvConfig) as (keyof typeof defaultEnvConfig)[]).reduce((accConfig, key) => {
  return { ...accConfig, [key]: process.env[key] ?? defaultEnvConfig[key] };
}, defaultEnvConfig);
