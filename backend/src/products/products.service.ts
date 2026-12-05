import { Inject, Injectable, forwardRef } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Like, Repository } from 'typeorm';
import Recommendation from './entities/recommendation.entity';
import { instanceToPlain } from 'class-transformer';
import { RecommendationResponseDTO } from './DTOs/recommendation-response.dto';
import axios from 'axios';
import { IUserPayload } from '../common/interfaces/user.interface';
import User from '../users/user.entity';
import { OrderResponseDTO } from './DTOs/order-response.dto';
import Order from './entities/order.entity';
import Product from './entities/product.entity';
import { ProductResponseDTO } from './DTOs/product-response.dto';
import { BaseMessageDTO } from '../common/base-dto';
import { RedisCacheService } from '../redis-cache/redis-cache.service';

@Injectable()
export class ProductsService {
  constructor(
    @Inject(forwardRef(() => RedisCacheService))
    private readonly redisCacheService: RedisCacheService,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Recommendation)
    private readonly recsRepository: Repository<Recommendation>,
    @InjectRepository(Order)
    private readonly ordersRepository: Repository<Order>,
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>
  ) {}

  async getRecommendations(userPayload: IUserPayload): Promise<Array<RecommendationResponseDTO>> {
    const user: User = await this.usersRepository.findOneBy({ id: userPayload.id, });
    const cachedRecs: Array<RecommendationResponseDTO> = await this.redisCacheService.get(`recommendations_${user.id}`);
    if (cachedRecs) {
      return cachedRecs;
    }

    const recs: Array<Recommendation> = await this.recsRepository.find({ order: { order: 'ASC', }, relations: [ 'product', ], });
    const apiKey = process.env.GEOAPIFY_API_KEY;

    const userAddressLine = encodeURIComponent(`${user.country} ${user.city} ${user.postalCode}`);
    const autocompleteUser = await axios({
      method: 'get',
      url: `https://api.geoapify.com/v1/geocode/autocomplete?text=${userAddressLine}&apiKey=${apiKey}`,
    });

    const lonUser = autocompleteUser.data?.features[0]?.properties.lon;
    const latUser = autocompleteUser.data?.features[0]?.properties.lat;

    for (const rec of recs) {
      const autocompleteProduct = await axios({
        method: 'get',
        url: `https://api.geoapify.com/v1/geocode/autocomplete?text=${rec.product.storedIn}&apiKey=${apiKey}`,
      });

      const lonProduct = autocompleteProduct.data?.features[0]?.properties.lon;
      const latProduct = autocompleteProduct.data?.features[0]?.properties.lat;

      const waypoints = `${latProduct},${lonProduct}|${latUser},${lonUser}`;
      const routing = await axios({
        method: 'get',
        url: `https://api.geoapify.com/v1/routing?waypoints=${waypoints}&mode=truck&apiKey=${apiKey}`,
      });

      rec.product.distance = 0;
      rec.product.deliveryTime = 0;
      if (routing.data?.features instanceof Array) {
        rec.product.distance = Math.ceil(routing.data?.features[0]?.properties.distance / 1000);
        rec.product.deliveryTime = Math.ceil(routing.data?.features[0]?.properties.time / 60);
      }
    }

    const data: Array<RecommendationResponseDTO> = recs.map((rec) => instanceToPlain(rec) as RecommendationResponseDTO);

    await this.redisCacheService.set(`recommendations_${user.id}`, data, 86400*1000);
    return data;
  }

  async createOrder(userPayload: IUserPayload, productId: number): Promise<OrderResponseDTO> {
    const product = await this.productsRepository.findOneBy({ id: productId, });

    const order = this.ordersRepository.create({
      productId,
      userId: userPayload.id,
      totalPrice: product.price,
    });

    await this.ordersRepository.save(order);
    return order;
  }

  async createOrders(userPayload: IUserPayload, productIds: Array<number>): Promise<BaseMessageDTO> {
    const products = await this.productsRepository.findBy({ id: In(productIds), });
    const ordersBatch = products.map(product => {
      return {
        productId: product.id,
        userId: userPayload.id,
        totalPrice: product.price,
      };
    });

    await this.ordersRepository.insert(ordersBatch);
    return { message: 'Successful creation of orders batch', };
  }

  async getOrders(userPayload: IUserPayload): Promise<Array<OrderResponseDTO>> {
    const orders = await this.ordersRepository.find({ where: { userId: userPayload.id, }, relations:[ 'product', ], });
    return orders;
  }

  async getBySearchQuery(query: string): Promise<Array<ProductResponseDTO>> {
    const products = await this.productsRepository.find({
      where: [
        { name: Like(`%${query}%`), },
        { description: Like(`%${query}%`), },
      ],
    });

    return products;
  }
}
