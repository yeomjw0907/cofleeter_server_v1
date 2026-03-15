import winston from 'winston';
import { config } from '../config.js';
import { EmailService, IEmailTemplate } from './email.service.js';

export class LocalEmailService implements EmailService {
  async send(data: IEmailTemplate): Promise<void> {
    const logger = winston.createLogger({
      format: winston.format.json(),
      transports: [new winston.transports.Console()],
      defaultMeta: { env: config.ENV, app_name: config.APP_NAME },
    });
    logger.info('send email', data);
  }
}
