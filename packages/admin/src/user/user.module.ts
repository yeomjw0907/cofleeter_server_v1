import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ADMIN_CHANNEL, User } from 'common';
import { createCommonService } from '../common/common.service.js';
import { UserController } from './user.controller.js';
import { UserService } from './user.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [createCommonService(ADMIN_CHANNEL.USER, User, ['password']), UserService],
  controllers: [UserController],
  exports: [],
})
export class UserModule {}
