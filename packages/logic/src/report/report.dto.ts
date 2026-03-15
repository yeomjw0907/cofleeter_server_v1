import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { BaseResponse } from 'common';

export class SendReportRequest {
  @IsString()
  @ApiProperty()
  readonly report: string;
}

export class SendReportResponse extends BaseResponse {}
