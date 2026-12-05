import {
  CreateDateColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm';

export default class BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn({ name: 'created_at', nullable: false, })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', nullable: true, })
  updatedAt: Date;
}
