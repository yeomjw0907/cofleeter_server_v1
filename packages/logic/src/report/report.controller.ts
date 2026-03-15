import { Body, Controller, Post, Session } from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';
import { ERROR_CODE, type IUserSession } from 'common';
import { SendReportRequest, SendReportResponse } from './report.dto.js';
import { ReportService } from './report.service.js';

@Controller({ path: 'report', version: '1' })
export class ReportController {
  constructor(private readonly reportService: ReportService) {}

  @Post('send')
  @ApiResponse({ type: SendReportResponse })
  async sendReport(@Body() body: SendReportRequest, @Session() session: IUserSession): Promise<SendReportResponse> {
    await this.reportService.sendReport(session.user_id, body.report);
    return { error: ERROR_CODE.OK };
  }
}
