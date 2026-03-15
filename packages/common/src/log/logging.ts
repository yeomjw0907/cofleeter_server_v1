import { Injectable } from '@nestjs/common';
import * as winston from 'winston';
import { config } from '../config.js';

@Injectable()
export class LoggingService {
  private readonly logger = winston.createLogger({
    format: winston.format.json(),
    transports: [new winston.transports.Console()],
    defaultMeta: { env: config.ENV, app_name: config.APP_NAME },
  });

  logInfo(
    message: string,
    jsonData: Record<string, string | number | Record<string, string | number> | undefined> = {},
  ) {
    this.logger.info(message, { alert: '', severity: 'INFO', ...jsonData });
  }
  logError(
    message: string,
    jsonData: Record<string, string | number | Record<string, string | number> | undefined> = {},
  ) {
    this.logger.error(message, { alert: '', severity: 'ERROR', ...jsonData });
  }
  logErrorWithAlert(
    message: string,
    jsonData: Record<string, string | number | Record<string, string | number> | undefined> = {},
  ) {
    this.logger.error(message, { alert: 'alert', severity: 'ERROR', ...jsonData });
  }
}
