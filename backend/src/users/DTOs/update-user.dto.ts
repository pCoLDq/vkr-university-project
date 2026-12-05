import { ApiProperty } from '@nestjs/swagger';
import { IsAlpha, IsISO31661Alpha2, IsOptional, IsPostalCode, IsString, MaxLength, MinLength } from 'class-validator';

export default class UpdateUserDto {
  @IsAlpha()
  @IsOptional()
  @MaxLength(20)
  @ApiProperty()
  firstName: string;

  @IsAlpha()
  @IsOptional()
  @MaxLength(20)
  @ApiProperty()
  lastName: string;

  @IsString()
  @IsOptional()
  @MinLength(8)
  @ApiProperty()
  password: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  city: string;

  @IsISO31661Alpha2()
  @IsOptional()
  @ApiProperty()
  country: string;

  @IsPostalCode('any')
  @IsOptional()
  @ApiProperty()
  postalCode: string;
}
