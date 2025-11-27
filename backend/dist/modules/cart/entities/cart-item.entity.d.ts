import { User } from "../../users/entities/user.entity";
import { Product } from "../../products/entities/product.entity";
export declare class CartItem {
    id: number;
    userid: User;
    product: Product;
    quantity: number;
    createdAt: Date;
    updatedAt: Date;
}
