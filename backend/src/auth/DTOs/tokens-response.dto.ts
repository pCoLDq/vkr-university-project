import { ApiProperty } from '@nestjs/swagger';

export default class TokensResponseDto {
    @ApiProperty()
    accessToken: string;
}
