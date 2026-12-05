import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import Product from './product.entity';

@Entity('recommendations')
export default class Recommendation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'integer', })
  order: number;

  @Column({ name: 'product_id', })
  productId: number;

  @ManyToOne(() => Product)
  @JoinColumn({ name: 'product_id', })
  product: Product;
}
