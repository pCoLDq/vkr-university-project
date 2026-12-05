import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { config } from 'dotenv';
import { dataSourceConfig } from '../ormconfig';
import { AuthModule } from './auth/auth.module';
import { APP_FILTER } from '@nestjs/core';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { RedisCacheModule } from './redis-cache/redis-cache.module';
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';

config();

@Module({
  imports: [
    TypeOrmModule.forRoot(dataSourceConfig),
    forwardRef(() => AuthModule),
    forwardRef(() => RedisCacheModule),
    forwardRef(() => UsersModule),
    forwardRef(() => ProductsModule),
  ],
  controllers: [ AppController, ],
  providers: [
    AppService,
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule {}
