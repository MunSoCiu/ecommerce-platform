import { Category } from "../../categories/entities/category.entity";
import { OrderItem } from "../../orders/entities/order-item.entity";
import { CartItem } from "../../cart/entities/cart-item.entity";
export declare class Product {
    id: number;
    title: string;
    description?: string;
    thumbnail?: string;
    price: string;
    discount?: string;
    stock: number;
    category?: Category | null;
    cartItems: CartItem[];
    orderItems: OrderItem[];
    createdAt: Date;
    updatedAt: Date;
    images?: {
        url: string;
        public_id: string;
        format: string;
    }[];
}
