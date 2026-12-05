import { ApiProperty } from '@nestjs/swagger';
import Product from '../entities/product.entity';

export class RecommendationResponseDTO {
  @ApiProperty()
  id: number;

  @ApiProperty()
  order: number;

  @ApiProperty()
  productId: number;

  @ApiProperty()
  product: Product;
}
