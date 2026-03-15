import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import argon2 from 'argon2';
import { Admin, ClientError, ERROR_CODE } from 'common';
import { Repository } from 'typeorm';

@Injectable()
export class AuthService {
  constructor(@InjectRepository(Admin) private readonly adminRepository: Repository<Admin>) {}

  async login(username: string, password: string) {
    const admin = await this.adminRepository.findOneBy({ username });
    if (!admin) {
      throw new ClientError('email not found', ERROR_CODE.EMAIL_NOT_FOUND);
    }
    const isValid = await argon2.verify(admin.password, password);
    if (!isValid) {
      throw new ClientError('password incorrect', ERROR_CODE.PASSWORD_INCORRECT);
    }
    return admin;
  }

  async changePassword(userId: number, newPassword: string) {
    const admin = await this.adminRepository.findOneBy({ id: userId });
    if (!admin) {
      throw new ClientError('email not found', ERROR_CODE.NO_USER);
    }
    const newHashed = await argon2.hash(newPassword);
    await this.adminRepository.update(userId, { password: newHashed });
  }

  async getAdmin(userId: number) {
    const admin = await this.adminRepository.findOneBy({ id: userId });
    if (!admin) {
      throw new ClientError('email not found', ERROR_CODE.NO_USER);
    }
    return admin;
  }
}
