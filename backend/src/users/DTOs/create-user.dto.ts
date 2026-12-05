import { ApiProperty } from '@nestjs/swagger';
import { IsAlpha, IsEmail, IsMobilePhone, IsNotEmpty, IsPostalCode, IsString, MaxLength, MinLength } from 'class-validator';

export default class CreateUserDto {
  @IsAlpha()
  @IsNotEmpty()
  @MaxLength(20)
  @ApiProperty()
  firstName: string;

  @IsAlpha()
  @IsNotEmpty()
  @MaxLength(20)
  @ApiProperty()
  lastName: string;

  @IsEmail()
  @IsNotEmpty()
  @ApiProperty()
  email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @ApiProperty()
  password: string;

  @IsMobilePhone()
  @IsNotEmpty()
  @ApiProperty()
  phoneNumber: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ required: false, })
  city: string;

  @IsNotEmpty()
  @ApiProperty()
  country: string;

  @IsPostalCode('any')
  @IsNotEmpty()
  @ApiProperty()
  postalCode: string;
}
