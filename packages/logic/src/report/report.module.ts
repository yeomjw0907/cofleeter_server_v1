import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmailModule, User } from 'common';
import { ReportController } from './report.controller.js';
import { ReportService } from './report.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([User]), EmailModule],
  providers: [ReportService],
  controllers: [ReportController],
  exports: [],
})
export class ReportModule {}
