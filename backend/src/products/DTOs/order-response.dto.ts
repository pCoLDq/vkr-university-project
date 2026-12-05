import { ApiProperty } from '@nestjs/swagger';
import { OrderStatusEnum } from '../enums/order-status.enum';
import { ProductResponseDTO } from './product-response.dto';
import { ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class OrderResponseDTO {
  @ApiProperty()
  id: number;

  @ApiProperty()
  totalPrice: number;

  @ApiProperty({ type: 'enum', enum: OrderStatusEnum, })
  status: OrderStatusEnum;

  @ApiProperty()
  userId: number;

  @ApiProperty()
  productId: number;

  @ApiProperty()
  @ValidateNested({ each: true, })
  @Type(() => ProductResponseDTO)
  product: ProductResponseDTO;
}
