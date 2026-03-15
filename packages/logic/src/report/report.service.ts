import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ClientError, EmailService, ERROR_CODE, User } from 'common';
import { Repository } from 'typeorm';
import { config } from '../config.js';

@Injectable()
export class ReportService {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    private readonly emailService: EmailService,
  ) {}

  async sendReport(userId: number, report: string) {
    const user = await this.userRepository.findOneBy({ id: userId });
    if (!user) {
      throw new ClientError('email not found', ERROR_CODE.NO_USER);
    }
    await this.emailService.send({
      from: `${config.EMAIL_SENDER}@${config.EMAIL_DOMAIN}`,
      to: user.email,
      subject: 'Report',
      text: '',
      attachment: report,
    });
  }
}
