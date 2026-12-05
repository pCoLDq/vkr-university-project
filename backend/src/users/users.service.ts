import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BadGatewayException, Injectable, Logger } from '@nestjs/common';
import { generatePasswordHash } from '../common/utilities/bcrypt';
import User from './user.entity';
import CreateUserDto from './DTOs/create-user.dto';
import UserResponseDto from './DTOs/user-response.dto';
import UpdateUserDto from './DTOs/update-user.dto';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>
  ) {}

  async create(user: CreateUserDto): Promise<UserResponseDto> {
    try {
      const newUser = { ...user, password: generatePasswordHash(user.password), };
      const savedUser = await this.usersRepository.save(newUser);
      delete savedUser.password;

      return savedUser;
    } catch (error) {
      this.logger.error(error.message);
      throw new BadGatewayException(error.message);
    }
  }

  async update(id: number, data: UpdateUserDto): Promise<UserResponseDto> {
    try {
      const user: User = await this.usersRepository.findOneBy({ id, });
      if (data.password) user.password = generatePasswordHash(data.password);
      await this.usersRepository.update(id, data);
      return user;
    } catch (error) {
      this.logger.error(error.message);
      throw new BadGatewayException(error.message);
    }
  }
}
