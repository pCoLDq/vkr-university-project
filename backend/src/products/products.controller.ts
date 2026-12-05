import { Body, Controller, Get, Post, Query, Req } from '@nestjs/common';
import { ApiBody, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { BaseController } from '../common/base-controller';
import { RecommendationResponseDTO } from './DTOs/recommendation-response.dto';
import { Auth } from '../auth/common/decorators/auth.decorator';
import { IAuthRequest } from '../common/interfaces/auth-request.interface';
import { OrderResponseDTO } from './DTOs/order-response.dto';
import { CreateOrderDTO } from './DTOs/create-order.dto';
import { ProductResponseDTO } from './DTOs/product-response.dto';
import { CreateBatchOrdersDTO } from './DTOs/create-batch-orders.dto';
import { BaseMessageDTO } from '../common/base-dto';

@ApiTags('Product')
@Controller('products')
export class ProductsController extends BaseController {
  constructor(
    private readonly productsService: ProductsService
  ) { super(); }

  @Auth()
  @ApiOkResponse({ description: 'Returns all daily recommendations', type: [ RecommendationResponseDTO, ], })
  @Get('recommendations')
  getAll(@Req() request: IAuthRequest): Promise<Array<RecommendationResponseDTO>> {
    return this.productsService.getRecommendations(request.user);
  }

  @Auth()
  @ApiOkResponse({ description: 'Returns matches by query', type: [ ProductResponseDTO, ], })
  @Get('browse')
  getBySearchQuery(@Query('query') query: string): Promise<Array<ProductResponseDTO>> {
    return this.productsService.getBySearchQuery(query);
  }

  @Auth()
  @ApiOkResponse({ description: 'Creates new order', type: OrderResponseDTO, })
  @ApiBody({ type: CreateOrderDTO, })
  @Post('orders')
  createOrder(@Req() request: IAuthRequest, @Body('productId') productId: number): Promise<OrderResponseDTO> {
    return this.productsService.createOrder(request.user, productId);
  }

  @Auth()
  @ApiOkResponse({ description: 'Creates new batch of orders', type: BaseMessageDTO, })
  @ApiBody({ type: CreateBatchOrdersDTO, })
  @Post('orders/batch')
  createOrders(@Req() request: IAuthRequest, @Body('productIds') productIds: Array<number>): Promise<BaseMessageDTO> {
    return this.productsService.createOrders(request.user, productIds);
  }

  @Auth()
  @ApiOkResponse({ description: 'Returns all orders of user', type: [ OrderResponseDTO, ], })
  @Get('orders')
  getOrders(@Req() request: IAuthRequest): Promise<Array<OrderResponseDTO>> {
    return this.productsService.getOrders(request.user);
  }
}
