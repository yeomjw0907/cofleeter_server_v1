import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Admin, EmailModule, redisProvider } from 'common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { SessionService } from './session.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Admin]), EmailModule],
  providers: [SessionService, redisProvider, AuthService],
  controllers: [AuthController],
  exports: [],
})
export class AuthModule {}
