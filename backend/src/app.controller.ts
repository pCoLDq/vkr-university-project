import { Controller, Get, Param, Res } from '@nestjs/common';
import { ApiOkResponse } from '@nestjs/swagger';
import { AppService } from './app.service';
import { InfoResponseDto } from './common/DTOs/info-response.dto';
import { PingResponseDto } from './common/DTOs/ping-response.dto';
import { Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @ApiOkResponse({ description: 'Getting information about an application instance', type: PingResponseDto, })
  @Get('healthcheck/ping')
  ping(): PingResponseDto {
    return { ping: 'PONG', };
  }

  @ApiOkResponse({ type: InfoResponseDto, })
  @Get('healthcheck/info')
  info(): InfoResponseDto {
    return this.appService.getInfo();
  }

  @Get('storage/:filename')
  display(@Res() res: Response, @Param('filename') filename: string): void {
    res.sendFile(filename, { root: 'storage', });
  }
}
