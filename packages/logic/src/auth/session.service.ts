import { Injectable } from '@nestjs/common';
import { ClientErrorWithAlert, ERROR_CODE, IUserReq, IUserSession } from 'common';

@Injectable()
export class SessionService {
  async regenerateSession(req: IUserReq): Promise<void> {
    if (req.session.user_id) {
      await new Promise<void>((resolve, reject) =>
        req.session.regenerate((err) => {
          if (err) reject(new ClientErrorWithAlert(err, ERROR_CODE.SERVER_ERROR));
          resolve();
        }),
      );
    }
  }

  async destroySession(req: IUserReq): Promise<void> {
    await new Promise<void>((resolve, reject) =>
      req.session.destroy((err) => {
        if (err) reject(new ClientErrorWithAlert(err, ERROR_CODE.SERVER_ERROR));
        resolve();
      }),
    );
  }

  fillSession(session: IUserSession, userId: number): IUserSession {
    session.user_id = userId;
    return session;
  }
}
