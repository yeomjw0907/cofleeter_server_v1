import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ADMIN_CHANNEL, CIIFuel } from 'common';
import { createCommonService } from '../common/common.service.js';
import { CIIFuelController } from './cii_fuel.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([CIIFuel])],
  providers: [createCommonService(ADMIN_CHANNEL.CII_FUEL, CIIFuel, [])],
  controllers: [CIIFuelController],
  exports: [],
})
export class CIIFuelModule {}
