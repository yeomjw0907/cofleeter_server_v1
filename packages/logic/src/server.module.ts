import { Module } from '@nestjs/common';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  CommonResponseInterceptor,
  HealthModule,
  HttpExceptionFilter,
  IUserSession,
  LoggingInterceptor,
  LoggingService,
  LoginGuard,
  redisProvider,
} from 'common';
import { AuthModule } from './auth/auth.module.js';
import { CalculateModule } from './calculate/calculate.module.js';
import { config } from './config.js';
import { ReportModule } from './report/report.module.js';

@Module({
  imports: [
    HealthModule,
    AuthModule,
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: config.DATABASE_HOST,
      port: Number.parseInt(config.DATABASE_PORT, 10) || 5432,
      database: config.DATABASE_NAME,
      username: config.DATABASE_USERNAME,
      password: config.DATABASE_PASSWORD,
      autoLoadEntities: true,
      synchronize: config.ENV === 'LOCAL',
    }),
    CalculateModule,
    ReportModule,
  ],
  controllers: [],
  providers: [
    { provide: APP_GUARD, useClass: LoginGuard<IUserSession> },
    { provide: APP_INTERCEPTOR, useClass: CommonResponseInterceptor },
    { provide: APP_INTERCEPTOR, useClass: LoggingInterceptor },
    { provide: APP_FILTER, useClass: HttpExceptionFilter },
    redisProvider,
    LoggingService,
  ],
})
export class ServerModule {}
