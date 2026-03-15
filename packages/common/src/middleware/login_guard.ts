import { CanActivate, ExecutionContext, Injectable, Module, SetMetadata } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import type { Observable } from 'rxjs';
import { IBaseSession } from '../constants.js';

const IS_PUBLIC_KEY = 'isPublic';
export const IsPublic = () => SetMetadata(IS_PUBLIC_KEY, true);

@Injectable()
export class LoginGuard<_T extends IBaseSession> implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) {
      return true;
    }
    const req = context.switchToHttp().getRequest<Request & { session: IBaseSession | undefined }>();
    if (req.session?.user_id !== undefined) {
      return true;
    }
    return false;
  }
}

@Module({
  exports: [Reflector],
  providers: [Reflector],
  imports: [],
})
export class ReflectorModule {}
