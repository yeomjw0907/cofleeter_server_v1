import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEmail, IsIn, IsString, ValidateNested } from 'class-validator';
import { BaseResponse, EMAIL_TYPE, type TEmailType } from 'common';

export class CheckEmailUniqueRequest {
  @IsEmail()
  @ApiProperty({ example: 'email@example.com' })
  readonly email: string;
}
export class CheckEmailUniqueResponse extends BaseResponse {
  @ApiProperty()
  readonly is_unique: boolean;
}
export class VerifyEmailRequest {
  @IsEmail()
  @ApiProperty({ example: 'email@example.com' })
  readonly email: string;
  @IsString()
  @ApiProperty()
  readonly code: string;
}

export class UserInfo {
  @IsString()
  @ApiProperty()
  readonly first_name: string;
  @IsString()
  @ApiProperty()
  readonly last_name: string;
  @IsEmail()
  @ApiProperty({ example: 'email@example.com' })
  readonly email: string;
  @IsString()
  @ApiProperty()
  readonly phone_number: string;
  @IsString()
  @ApiProperty()
  readonly password: string;
  @IsString()
  @ApiProperty()
  readonly company_name: string;
}
export class RegisterRequest {
  @IsString()
  @ApiProperty()
  readonly code: string;
  @ApiProperty({ type: UserInfo })
  @ValidateNested()
  @Type(() => UserInfo)
  readonly user_info: UserInfo;
}

export class LoginRequest {
  @IsEmail()
  @ApiProperty({ example: 'email@example.com' })
  readonly email: string;

  @IsString()
  @ApiProperty()
  readonly password: string;
}
export class LoginResponse extends BaseResponse {
  @ApiProperty()
  readonly first_name: string;
  @ApiProperty()
  readonly last_name: string;
  @ApiProperty()
  readonly company_name: string;
}

export class LogoutRequest {}

export class SendEmailRequest {
  @IsEmail()
  @ApiProperty({ example: 'email@example.com' })
  readonly email: string;
  @IsIn(Object.values(EMAIL_TYPE))
  @ApiProperty({ enum: Object.values(EMAIL_TYPE) })
  readonly type: TEmailType;
}

export class GetInfoRequest {}
export class GetInfoResponse extends BaseResponse {
  @ApiProperty()
  readonly first_name: string;
  @ApiProperty()
  readonly last_name: string;
  @ApiProperty()
  readonly company_name: string;
  @ApiProperty()
  readonly phone_number: string;
  @ApiProperty()
  readonly email: string;
}
export class ChangePasswordRequest {
  @IsString()
  @ApiProperty()
  readonly old_password: string;
  @IsString()
  @ApiProperty()
  readonly new_password: string;
}

export class ResetPasswordRequest {
  @IsEmail()
  @ApiProperty({ example: 'email@example.com' })
  readonly email: string;
  @IsString()
  @ApiProperty()
  readonly code: string;
  @IsString()
  @ApiProperty()
  readonly new_password: string;
}
