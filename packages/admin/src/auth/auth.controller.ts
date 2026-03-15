import { Body, Controller, Post, Req, Session } from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';
import { BaseResponse, ERROR_CODE, type IAdminReq, type IAdminSession, IsPublic } from 'common';
import {
  ChangePasswordRequest,
  GetInfoRequest,
  GetInfoResponse,
  LoginRequest,
  LoginResponse,
  LogoutRequest,
} from './auth.dto.js';
import { AuthService } from './auth.service.js';
import { SessionService } from './session.service.js';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly sessionService: SessionService,
    private readonly authService: AuthService,
  ) {}

  @IsPublic()
  @Post('login')
  @ApiResponse({ type: LoginResponse })
  async login(@Body() body: LoginRequest, @Req() req: IAdminReq): Promise<LoginResponse> {
    await this.sessionService.regenerateSession(req);
    const user = await this.authService.login(body.username, body.password);
    this.sessionService.fillSession(req.session, user.id);
    return { error: ERROR_CODE.OK };
  }

  @Post('logout')
  @ApiResponse({ type: BaseResponse })
  async logout(@Body() _body: LogoutRequest, @Req() req: IAdminReq): Promise<BaseResponse> {
    await this.sessionService.destroySession(req);
    return { error: ERROR_CODE.OK };
  }

  @Post('info')
  @ApiResponse({ type: GetInfoResponse })
  async getInfo(@Body() _body: GetInfoRequest, @Session() session: IAdminSession): Promise<GetInfoResponse> {
    const user = await this.authService.getAdmin(session.user_id);
    return { error: ERROR_CODE.OK, username: user.username };
  }

  @Post('change_password')
  @ApiResponse({ type: BaseResponse })
  async changePassword(@Body() body: ChangePasswordRequest, @Session() session: IAdminSession): Promise<BaseResponse> {
    await this.authService.changePassword(session.user_id, body.new_password);
    return { error: ERROR_CODE.OK };
  }
}
