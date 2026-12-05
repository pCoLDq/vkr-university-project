import { Injectable } from '@nestjs/common';
import { name, version } from '../package.json';
import { InfoResponseDto } from './common/DTOs/info-response.dto';

@Injectable()
export class AppService {
  getInfo(): InfoResponseDto {
    return {
      appName: name,
      appVersion: version,
      nodeVersion: process.version,
      environment: String(process.env.ENV),
    };
  }
}
