import { Repository } from "typeorm";
import { CartItem } from "./entities/cart-item.entity";
import { Product } from "../products/entities/product.entity";
import { User } from "../users/entities/user.entity";
import { AddToCartDto } from "./dto/add-to-cart.dto";
export declare class CartService {
    private cartRepo;
    private productRepo;
    private userRepo;
    constructor(cartRepo: Repository<CartItem>, productRepo: Repository<Product>, userRepo: Repository<User>);
    getCart(userId: number): Promise<{
        items: CartItem[];
        total: number;
    }>;
    addToCart(userId: number, dto: AddToCartDto): Promise<CartItem>;
    updateQuantity(userId: number, productId: number, quantity: number): Promise<CartItem | {
        message: string;
    }>;
    removeFromCart(userId: number, productId: number): Promise<{
        message: string;
    }>;
    clearCart(userId: number): Promise<{
        message: string;
    }>;
}
