import { Request } from 'express';
import { IUserPayload } from './user.interface';

export interface IAuthRequest extends Request {
  user: IUserPayload;
}
