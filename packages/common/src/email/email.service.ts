export interface IEmailTemplate {
  from: string;
  to: string;
  subject: string;
  text: string;
  html?: string;
  attachment?: string;
}

export abstract class EmailService {
  abstract send(data: IEmailTemplate): Promise<void>;
}
