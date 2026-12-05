import { ApiProperty } from '@nestjs/swagger';

export class InfoResponseDto {
  @ApiProperty()
  appName: string;

  @ApiProperty()
  appVersion: string;

  @ApiProperty()
  nodeVersion: string;

  @ApiProperty()
  environment: string;
}
