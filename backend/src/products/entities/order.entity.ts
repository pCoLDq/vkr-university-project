import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import User from '../../users/user.entity';
import Product from './product.entity';
import BaseEntity from '../../common/base.entity';
import { OrderStatusEnum } from '../enums/order-status.enum';

@Entity('orders')
export default class Order extends BaseEntity {
  @Column()
  totalPrice: number;

  @Column({ type: 'enum', enum: OrderStatusEnum, default: OrderStatusEnum.PENDING, })
  status: OrderStatusEnum = OrderStatusEnum.PENDING;

  @Column({ name: 'user_id', })
  userId: number;

  @Column({ name: 'product_id', })
  productId: number;

  @ManyToOne(() => User, user => user.orders)
  @JoinColumn({ name: 'user_id', })
  user: User;

  @ManyToOne(() => Product, product => product.orders)
  @JoinColumn({ name: 'product_id', })
  product: Product;
}
