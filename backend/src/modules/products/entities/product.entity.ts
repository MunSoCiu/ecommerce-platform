import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
} from "typeorm";

import { Category } from "../../categories/entities/category.entity";
import { OrderItem } from "../../orders/entities/order-item.entity";
import { CartItem } from "../../cart/entities/cart-item.entity";

@Entity("products")
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  title!: string;

  @Column({ type: "text", nullable: true })
  description?: string;

  @Column({ nullable: true }) // ⭐ thumbnail có thể null
  thumbnail?: string;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  price!: string;

  @Column({ type: "decimal", precision: 5, scale: 2, nullable: true })
  discount?: string;

  @Column({ type: "int", default: 0 })
  stock!: number;

  @ManyToOne(() => Category, (category) => category.products, {
    onDelete: "SET NULL",
    nullable: true,
  })
  category?: Category | null;

  @OneToMany(() => CartItem, (cart) => cart.product)
  cartItems!: CartItem[];

  @OneToMany(() => OrderItem, (item) => item.product)
  orderItems!: OrderItem[];

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt!: Date;

  @Column({ type: "json", nullable: true })
  images?: { url: string; public_id: string; format: string }[];
}
