import { Injectable } from '@nestjs/common';
import { ClientErrorWithAlert, ERROR_CODE, IAdminReq, IAdminSession } from 'common';

@Injectable()
export class SessionService {
  async regenerateSession(req: IAdminReq): Promise<void> {
    if (req.session.user_id) {
      await new Promise<void>((resolve, reject) =>
        req.session.regenerate((err) => {
          if (err) reject(new ClientErrorWithAlert(err, ERROR_CODE.SERVER_ERROR));
          resolve();
        }),
      );
    }
  }

  async destroySession(req: IAdminReq): Promise<void> {
    await new Promise<void>((resolve, reject) =>
      req.session.destroy((err) => {
        if (err) reject(new ClientErrorWithAlert(err, ERROR_CODE.SERVER_ERROR));
        resolve();
      }),
    );
  }

  fillSession(session: IAdminSession, userId: number): IAdminSession {
    session.user_id = userId;
    return session;
  }
}
