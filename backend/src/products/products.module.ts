import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { AuthModule } from '../auth/auth.module';
import { RedisCacheModule } from '../redis-cache/redis-cache.module';
import Product from './entities/product.entity';
import Recommendation from './entities/recommendation.entity';
import User from '../users/user.entity';
import Order from './entities/order.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([ Product, Recommendation, User, Order, ]),
    forwardRef(() => AuthModule),
    forwardRef(() => RedisCacheModule),
  ],
  controllers: [ ProductsController, ],
  providers: [ ProductsService, ],
})
export class ProductsModule {}
