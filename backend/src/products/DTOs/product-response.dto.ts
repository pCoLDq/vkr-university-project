import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsDecimal, IsEnum, IsNotEmpty, IsString } from 'class-validator';
// import { Type } from 'class-transformer';
import { CategoryEnum } from '../enums/category.enum';
// import { ProductPhotoResponseDTO } from './photo-response.dto';

export class ProductResponseDTO {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  storedIn: string;

  @ApiProperty()
  @IsNotEmpty()
  photoUrl: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsDecimal()
  price: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsBoolean()
  isActive: boolean;

  @ApiProperty()
  @IsNotEmpty()
  deliveryTime?: number;

  @ApiProperty()
  @IsNotEmpty()
  distance?: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsEnum(CategoryEnum)
  category: CategoryEnum;
}
