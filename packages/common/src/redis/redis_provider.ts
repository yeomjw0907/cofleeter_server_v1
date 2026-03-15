import { Inject } from '@nestjs/common';
import { Redis } from 'ioredis';
import { config } from '../config.js';

const REDIS_TOKEN = 'REDIS_CLIENT';
export const InjectRedis = () => Inject(REDIS_TOKEN);
export const redisProvider = {
  provide: REDIS_TOKEN,
  useFactory: async () => new Redis({ host: config.REDIS_HOST, port: parseInt(config.REDIS_PORT, 10) }),
};
