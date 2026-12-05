import { ApiProperty } from '@nestjs/swagger';

export default class UrlResponseDto {
    @ApiProperty()
    url: string;
}
