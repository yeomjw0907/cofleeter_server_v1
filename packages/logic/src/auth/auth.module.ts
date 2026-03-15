import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmailModule, redisProvider, User } from 'common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { SessionService } from './session.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([User]), EmailModule],
  providers: [SessionService, redisProvider, AuthService],
  controllers: [AuthController],
  exports: [],
})
export class AuthModule {}
