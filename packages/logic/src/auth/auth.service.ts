import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import argon2 from 'argon2';
import { ClientError, ClientErrorWithAlert, EmailService, ERROR_CODE, InjectRedis, User } from 'common';
import { Dayjs } from 'dayjs';
import { Redis } from 'ioredis';
import { Repository } from 'typeorm';
import { config } from '../config.js';
import { UserInfo } from './auth.dto.js';
import { emailContent } from './template.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly emailService: EmailService,
    @InjectRedis() private readonly redisClient: Redis,
    @InjectRepository(User) private readonly userRepository: Repository<User>,
  ) {}

  private readonly REDIS_RATE_LIMIT_KEY = 'email:';
  private readonly REDIS_CODE_KEY = 'email_code:';
  private readonly RATE_LIMIT_EXPIRE_SECOND = 60;
  private readonly CODE_EXPIRE_SECOND = 60 * 20;

  async checkEmailUnique(email: string) {
    return !(await this.userRepository.existsBy({ email }));
  }

  private generateRateLimitRedisKey(email: string) {
    return `${this.REDIS_RATE_LIMIT_KEY}${email}`;
  }
  private generateCodeRedisKey(email: string) {
    return `${this.REDIS_CODE_KEY}${email}`;
  }
  async saveCode(email: string, code: string) {
    await this.redisClient.set(this.generateCodeRedisKey(email), code, 'EX', this.CODE_EXPIRE_SECOND);
  }
  async sendEmail(email: string, code: string) {
    const data = await this.redisClient.set(
      this.generateRateLimitRedisKey(email),
      code,
      'EX',
      this.RATE_LIMIT_EXPIRE_SECOND,
      'NX',
      'GET',
    );
    if (data !== null) {
      throw new ClientErrorWithAlert(`too often email ${email}`, ERROR_CODE.CLIENT_ERROR);
    }
    await this.emailService.send({
      from: `${config.EMAIL_SENDER}@${config.EMAIL_DOMAIN}`,
      to: email,
      subject: 'Verify your identity',
      text: code,
      html: emailContent(code),
    });
  }

  async checkCode(email: string, code: string) {
    const data = await this.redisClient.get(this.generateCodeRedisKey(email));
    if (data !== code) {
      throw new ClientError('wrong code', ERROR_CODE.WRONG_CODE);
    }
  }
  async deleteCode(email: string) {
    await this.redisClient.del(this.generateCodeRedisKey(email));
  }

  async register(userInfo: UserInfo, now: Dayjs) {
    const hashed = await argon2.hash(userInfo.password);
    const user = this.userRepository.create({
      ...userInfo,
      password: hashed,
      registered_timestamp: now.valueOf(),
      disabled: false,
    });
    await this.userRepository.insert(user);
  }

  async login(email: string, password: string) {
    const user = await this.userRepository.findOneBy({ email });
    if (!user) {
      throw new ClientError('email not found', ERROR_CODE.EMAIL_NOT_FOUND);
    }
    const isValid = await argon2.verify(user.password, password);
    if (!isValid) {
      throw new ClientError('password incorrect', ERROR_CODE.PASSWORD_INCORRECT);
    }
    return user;
  }

  async changePassword(userId: number, oldPassword: string, newPassword: string) {
    const user = await this.userRepository.findOneBy({ id: userId });
    if (!user) {
      throw new ClientError('email not found', ERROR_CODE.NO_USER);
    }
    const isValid = await argon2.verify(user.password, oldPassword);
    if (!isValid) {
      throw new ClientError('password incorrect', ERROR_CODE.PASSWORD_INCORRECT);
    }
    const newHashed = await argon2.hash(newPassword);
    await this.userRepository.update(userId, { password: newHashed });
  }

  async resetPassword(email: string, newPassword: string) {
    const user = await this.userRepository.findOneBy({ email });
    if (!user) {
      throw new ClientError('email not found', ERROR_CODE.NO_USER);
    }
    const newHashed = await argon2.hash(newPassword);
    await this.userRepository.update(user.id, { password: newHashed });
  }

  async getUser(userId: number) {
    const user = await this.userRepository.findOneBy({ id: userId });
    if (!user) {
      throw new ClientError('email not found', ERROR_CODE.NO_USER);
    }
    return user;
  }
}
