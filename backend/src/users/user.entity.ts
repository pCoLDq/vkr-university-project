import { Entity, Column, OneToMany } from 'typeorm';
import { compareHashPassword } from '../common/utilities/bcrypt';
import BaseEntity from '../common/base.entity';
import { Exclude } from 'class-transformer';
import Order from 'src/products/entities/order.entity';

@Entity('users')
export default class User extends BaseEntity {
  @Column({ name: 'first_name', })
  firstName: string;

  @Column({ name: 'last_name', })
  lastName: string;

  @Column({ unique: true, })
  email: string;

  @Column({ select: false, })
  @Exclude()
  password: string;

  @Column({ unique: true, nullable: true, name: 'phone_number', })
  phoneNumber: string;

  @Column()
  country: string;

  @Column()
  city: string;

  @Column({ name: 'postal_code', })
  postalCode: string;

  @OneToMany(() => Order, (order) => order.user)
  orders: Array<Order>;

  validate(password: string): boolean {
    return compareHashPassword(password, this.password);
  }
}
