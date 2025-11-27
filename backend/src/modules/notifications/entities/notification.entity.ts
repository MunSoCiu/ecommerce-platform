import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from "typeorm";
import { User } from "../../users/entities/user.entity";

@Entity("notifications")
export class Notification {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column({ type: "text", nullable: true })
  message?: string;

  @Column({ default: false })
  isRead!: boolean;

  @Column({ default: "system" })
  type!: string; // e.g. 'order', 'promo', 'system'

  @ManyToOne(() => User, (user) => user.id, {
    onDelete: "CASCADE",
    nullable: true,
  })
  user?: User;

  @CreateDateColumn()
  createdAt!: Date;
}
