import { Controller, Post, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import LoginDto from './DTOs/login.dto';
import { ApiBody, ApiConsumes, ApiCreatedResponse, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import TokensResponseDto from './DTOs/tokens-response.dto';
import { IAuthRequest } from '../common/interfaces/auth-request.interface';
import { BaseController } from '../common/base-controller';

@ApiTags('Auth')
@Controller('auth')
@ApiConsumes('application/x-www-form-urlencoded')
export class AuthController extends BaseController {
  constructor(private readonly authService: AuthService) { super(); }

  @UseGuards(AuthGuard('local'))
  @Post('login')
  @ApiBody({
    type: LoginDto,
  })
  @ApiCreatedResponse({ description: 'Successful authentication', type: TokensResponseDto, })
  login(@Req() request: IAuthRequest): TokensResponseDto {
    return this.authService.login(request.user);
  }
}
