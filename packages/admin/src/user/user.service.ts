import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ClientErrorWithAlert, ERROR_CODE, User } from 'common';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
  constructor(@InjectRepository(User) private readonly userRepository: Repository<User>) {}

  async checkDisabled(id: number) {
    const user = await this.userRepository.findOneBy({ id });
    if (!user) {
      throw new ClientErrorWithAlert('User not found', ERROR_CODE.NO_USER);
    }
    return user.disabled;
  }
}
