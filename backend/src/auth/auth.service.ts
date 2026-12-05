import { Injectable, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { IUserPayload } from '../common/interfaces/user.interface';
import { Repository } from 'typeorm';
import User from '../users/user.entity';
import JwtPayload from './common/strategies/jwt.payload';
import TokensResponseDto from './DTOs/tokens-response.dto';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService
  ) {}

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.findUserWithPassword(email);

    if (user && user.validate(password)) {
      delete user.password;
      return user;
    }
    return null;
  }

  generateTokens(user: IUserPayload): TokensResponseDto {
    const { id, firstName, lastName, } = user;
    const payload: JwtPayload = { id, firstName, lastName, };

    const accessToken = this.jwtService.sign(payload);

    this.logger.log(`Sending tokens for user with id = ${id}`);
    return { accessToken, };
  }

  login(user: IUserPayload): TokensResponseDto {
    return this.generateTokens(user);
  }

  findUserWithPassword(email: string): Promise<User> {
    return this.usersRepository.findOne({ where: { email, }, select: [ 'id', 'firstName', 'lastName', 'password', ], });
  }
}
