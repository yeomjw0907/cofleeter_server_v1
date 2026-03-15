import { Body, Controller, Post, Req, Session } from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';
import { BaseResponse, ERROR_CODE, IsPublic, type IUserReq, type IUserSession } from 'common';
import dayjs from 'dayjs';
import { generate } from 'generate-password';
import {
  ChangePasswordRequest,
  CheckEmailUniqueRequest,
  CheckEmailUniqueResponse,
  GetInfoRequest,
  GetInfoResponse,
  LoginRequest,
  LoginResponse,
  LogoutRequest,
  RegisterRequest,
  ResetPasswordRequest,
  SendEmailRequest,
  VerifyEmailRequest,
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
  @Post('check_email_unique')
  @ApiResponse({ type: CheckEmailUniqueResponse })
  async checkEmailUnique(@Body() body: CheckEmailUniqueRequest): Promise<CheckEmailUniqueResponse> {
    const isUnique = await this.authService.checkEmailUnique(body.email);
    return { error: ERROR_CODE.OK, is_unique: isUnique };
  }

  @IsPublic()
  @Post('register')
  @ApiResponse({ type: BaseResponse })
  async register(@Body() body: RegisterRequest): Promise<BaseResponse> {
    const now = dayjs();
    await this.authService.checkCode(body.user_info.email, body.code);
    await this.authService.register(body.user_info, now);
    await this.authService.deleteCode(body.user_info.email);
    return { error: ERROR_CODE.OK };
  }

  @IsPublic()
  @Post('send_email')
  @ApiResponse({ type: BaseResponse })
  async sendEmail(@Body() body: SendEmailRequest): Promise<BaseResponse> {
    const code = generate({ length: 6, numbers: true, symbols: false, lowercase: false, uppercase: true });
    await this.authService.saveCode(body.email, code);
    await this.authService.sendEmail(body.email, code);
    return { error: ERROR_CODE.OK };
  }

  @IsPublic()
  @Post('verify_email')
  @ApiResponse({ type: BaseResponse })
  async verifyEmail(@Body() body: VerifyEmailRequest): Promise<BaseResponse> {
    await this.authService.checkCode(body.email, body.code);
    return { error: ERROR_CODE.OK };
  }

  @IsPublic()
  @Post('login')
  @ApiResponse({ type: LoginResponse })
  async login(@Body() body: LoginRequest, @Req() req: IUserReq): Promise<LoginResponse> {
    await this.sessionService.regenerateSession(req);
    const user = await this.authService.login(body.email, body.password);
    this.sessionService.fillSession(req.session, user.id);
    return {
      error: ERROR_CODE.OK,
      first_name: user.first_name,
      last_name: user.last_name,
      company_name: user.company_name,
    };
  }

  @Post('logout')
  @ApiResponse({ type: BaseResponse })
  async logout(@Body() _body: LogoutRequest, @Req() req: IUserReq): Promise<BaseResponse> {
    await this.sessionService.destroySession(req);
    return { error: ERROR_CODE.OK };
  }

  @Post('info')
  @ApiResponse({ type: GetInfoResponse })
  async getInfo(@Body() _body: GetInfoRequest, @Session() session: IUserSession): Promise<GetInfoResponse> {
    const user = await this.authService.getUser(session.user_id);
    return {
      error: ERROR_CODE.OK,
      first_name: user.first_name,
      last_name: user.last_name,
      company_name: user.company_name,
      phone_number: user.phone_number,
      email: user.email,
    };
  }

  @Post('change_password')
  @ApiResponse({ type: BaseResponse })
  async changePassword(@Body() body: ChangePasswordRequest, @Session() session: IUserSession): Promise<BaseResponse> {
    await this.authService.changePassword(session.user_id, body.old_password, body.new_password);
    return { error: ERROR_CODE.OK };
  }

  @IsPublic()
  @Post('reset_password')
  @ApiResponse({ type: BaseResponse })
  async resetPassword(@Body() body: ResetPasswordRequest): Promise<BaseResponse> {
    await this.authService.checkCode(body.email, body.code);
    await this.authService.resetPassword(body.email, body.new_password);
    await this.authService.deleteCode(body.email);
    return { error: ERROR_CODE.OK };
  }
}
