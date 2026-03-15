import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ADMIN_CHANNEL, Admin } from 'common';
import { createCommonService } from '../common/common.service.js';
import { AdminController } from './admin.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([Admin])],
  providers: [createCommonService(ADMIN_CHANNEL.ADMIN, Admin, ['password'])],
  controllers: [AdminController],
  exports: [],
})
export class AdminModule {}
