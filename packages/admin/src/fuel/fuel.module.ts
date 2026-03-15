import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ADMIN_CHANNEL, Fuel } from 'common';
import { createCommonService } from '../common/common.service.js';
import { FuelController } from './fuel.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([Fuel])],
  providers: [createCommonService(ADMIN_CHANNEL.FUEL, Fuel, [])],
  controllers: [FuelController],
  exports: [],
})
export class FuelModule {}
