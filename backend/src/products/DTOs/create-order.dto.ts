import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNumber } from 'class-validator';

export class CreateOrderDTO {
  @ApiProperty({ name: 'productId', })
  @IsNumber()
  @Type(() => Number)
  productId: number;
}
