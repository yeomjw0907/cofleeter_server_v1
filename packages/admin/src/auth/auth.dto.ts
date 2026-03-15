import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { BaseResponse } from 'common';

export class LoginRequest {
  @IsString()
  @ApiProperty()
  readonly username: string;

  @IsString()
  @ApiProperty()
  readonly password: string;
}
export class LoginResponse extends BaseResponse {}

export class LogoutRequest {}

export class GetInfoRequest {}
export class GetInfoResponse extends BaseResponse {
  @ApiProperty()
  readonly username: string;
}

export class ChangePasswordRequest {
  @IsString()
  @ApiProperty()
  readonly new_password: string;
}
