import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { LocalStrategy } from './common/strategies/local.strategy';
import { JwtStrategy } from './common/strategies/jwt.strategy';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import User from '../users/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([ User, ]),
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: {
        expiresIn: `${Number(process.env.JWT_EXPIRES_IN_MIN) * 60}s`,
      },
    }),
  ],
  controllers: [ AuthController, ],
  providers: [ AuthService, LocalStrategy, JwtStrategy, ],
})
export class AuthModule {}
