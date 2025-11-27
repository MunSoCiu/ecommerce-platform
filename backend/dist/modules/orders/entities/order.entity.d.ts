import { User } from "../../users/entities/user.entity";
import { OrderItem } from "./order-item.entity";
export type OrderStatus = "pending" | "paid" | "shipping" | "completed" | "canceled";
export declare class Order {
    id: number;
    user: User;
    items: OrderItem[];
    totalAmount: number;
    status: OrderStatus;
    paymentMethod?: string;
    paymentId?: string;
    shippingAddress?: string;
    createdAt: Date;
    updatedAt: Date;
}
