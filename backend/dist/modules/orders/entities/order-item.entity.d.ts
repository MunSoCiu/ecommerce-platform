import { Product } from "../../products/entities/product.entity";
import { Order } from "./order.entity";
export declare class OrderItem {
    id: number;
    order: Order;
    product: Product;
    quantity: number;
    price: string;
}
