import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { UseGuards, applyDecorators } from '@nestjs/common';

export function Auth(): MethodDecorator & ClassDecorator {
  return applyDecorators(UseGuards(AuthGuard('jwt')), ApiBearerAuth());
}
