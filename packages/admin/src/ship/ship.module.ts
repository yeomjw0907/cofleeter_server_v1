import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ADMIN_CHANNEL, DDVector, Ship } from 'common';
import { createCommonService } from '../common/common.service.js';
import { ShipController } from './ship.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([Ship, DDVector])],
  providers: [createCommonService(ADMIN_CHANNEL.SHIP, Ship, [])],
  controllers: [ShipController],
  exports: [],
})
export class ShipModule {}
