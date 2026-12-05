import { Entity, Column, OneToMany } from 'typeorm';
import BaseEntity from '../../common/base.entity';
import Order from './order.entity';
import { CategoryEnum } from '../enums/category.enum';
import { Expose } from 'class-transformer';

@Entity('products')
export default class Product extends BaseEntity {
  @Column()
  name: string;

  @Column({ type: 'text', })
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, })
  price: number;

  @Column({ default: true, name: 'is_active', })
  isActive: boolean;

  @Column({ type: 'varchar', name: 'stored_in', default: 'Simferopol', })
  storedIn: string;

  @Column({ type: 'varchar', name: 'photo_url', })
  photoUrl: string;

  @Column({ type: 'enum', enum: CategoryEnum, default: CategoryEnum.OTHER, })
  category: CategoryEnum;

  @OneToMany(() => Order, (order) => order.product)
  orders: Array<Order>;

  @Expose({ name: 'deliveryTime', })
  deliveryTime?: number;

  @Expose({ name: 'distance', })
  distance?: number;
}
