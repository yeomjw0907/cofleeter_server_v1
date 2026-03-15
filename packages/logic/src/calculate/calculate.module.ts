import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CIIFuel, DDVector, Fuel, Ship } from 'common';
import { CalculateController } from './calculate.controller.js';
import { CalculateService } from './calculate.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Fuel, CIIFuel, Ship, DDVector])],
  providers: [CalculateService],
  controllers: [CalculateController],
  exports: [],
})
export class CalculateModule {}
