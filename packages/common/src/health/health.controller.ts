import { Controller, Get } from '@nestjs/common';
import { ApiExcludeEndpoint } from '@nestjs/swagger';
import { IsPublic } from '../middleware/login_guard.js';

@Controller('health')
export class HealthController {
  @IsPublic()
  @ApiExcludeEndpoint()
  @Get('readiness')
  readinessCheck() {
    return { status: 'ok' };
  }
}
