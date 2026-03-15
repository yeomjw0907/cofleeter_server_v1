import { Module } from '@nestjs/common';
import { config } from '../config.js';
import { EmailService } from './email.service.js';
import { LocalEmailService } from './local.js';
import { SESService } from './ses.js';

@Module({
  providers: [{ provide: EmailService, useClass: config.EMAIL_TYPE === 'LOCAL' ? LocalEmailService : SESService }],
  exports: [EmailService],
})
export class EmailModule {}
