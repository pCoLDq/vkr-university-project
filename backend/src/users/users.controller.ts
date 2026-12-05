import { Body, Controller, Post, Put, Req } from '@nestjs/common';
import { ApiBody, ApiCreatedResponse, ApiTags } from '@nestjs/swagger';
import CreateUserDto from './DTOs/create-user.dto';
import UpdateUserDto from './DTOs/update-user.dto';
import UserResponseDto from './DTOs/user-response.dto';
import { UsersService } from './users.service';
import { Auth } from '../auth/common/decorators/auth.decorator';
import { IAuthRequest } from '../common/interfaces/auth-request.interface';
import { BaseController } from '../common/base-controller';

@ApiTags('Users')
@Controller('users')
export class UsersController extends BaseController {
  constructor(private readonly usersService: UsersService) { super(); }

  @Post()
  @ApiBody({
    type: CreateUserDto,
  })
  @ApiCreatedResponse({ description: 'User was successfully created', type: UserResponseDto, })
  create(@Body() user: CreateUserDto): Promise<UserResponseDto> {
    return this.usersService.create(user);
  }

  @Auth()
  @Put()
  @ApiBody({
    type: UpdateUserDto,
  })
  @ApiCreatedResponse({ description: 'User was successfully updated', type: UserResponseDto, })
  update(@Req() req: IAuthRequest, @Body() data: UpdateUserDto): Promise<UserResponseDto> {
    return this.usersService.update(req.user.id, data);
  }
}
