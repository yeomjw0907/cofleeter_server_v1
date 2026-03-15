import { RequestMethod, Type, VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { RedisStore } from 'connect-redis';
import session from 'express-session';
import helmet from 'helmet';
import { Redis } from 'ioredis';
import { config } from './config.js';
import { CustomValidationPipe } from './utils.js';

export async function bootstrap(
  module: Type,
  cors: (string | RegExp)[] = [],
  sessionInfo: { prefix: string; secret: string } | undefined = undefined,
  urlPrefix: string = config.URL_PREFIX,
) {
  const app = await NestFactory.create(module);
  app.setGlobalPrefix(urlPrefix, { exclude: [{ path: 'health/readiness', method: RequestMethod.GET }] });
  app.enableVersioning({ type: VersioningType.URI });
  if (config.ENV !== 'LOCAL') {
    app.use(helmet());
  }
  if (config.ENV !== 'PROD') {
    app.enableCors({
      methods: ['POST'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      origin: ['http://localhost:5173', ...cors],
    });
  } else if (cors.length > 0) {
    app.enableCors({
      methods: ['POST'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      origin: cors,
    });
  }

  app.enableVersioning();

  if (sessionInfo) {
    const redisClient = new Redis({ host: config.REDIS_HOST, port: parseInt(config.REDIS_PORT, 10) });
    app.use(
      session({
        store: new RedisStore({
          client: redisClient,
          prefix: sessionInfo.prefix,
          ttl: 60 * 60, // seconds
          // biome-ignore lint/suspicious/noExplicitAny: <>
        }) as any,
        saveUninitialized: false,
        secret: sessionInfo.secret,
        resave: false,
        cookie: {
          maxAge: 24 * 60 * 60 * 1000,
        },
      }),
    );
  }

  app.useGlobalPipes(
    new CustomValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  if (config.ENV !== 'PROD') {
    const swaggerConfig = new DocumentBuilder().build();
    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup(`${urlPrefix}/docs`, app, document, {
      swaggerOptions: { defaultModelsExpandDepth: -1, docExpansion: 'none' },
    });
  }

  await app.listen(Number.parseInt(config.PORT, 10) || 3000);
}
