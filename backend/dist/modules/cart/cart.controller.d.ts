import { CartService } from "./cart.service";
import { AddToCartDto } from "./dto/add-to-cart.dto";
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    getCart(userId: number): Promise<{
        items: import("./entities/cart-item.entity").CartItem[];
        total: number;
    }>;
    addToCart(userId: number, dto: AddToCartDto): Promise<import("./entities/cart-item.entity").CartItem>;
    updateQuantity(userId: number, productId: number, quantity: number): Promise<import("./entities/cart-item.entity").CartItem | {
        message: string;
    }>;
    removeFromCart(userId: number, productId: number): Promise<{
        message: string;
    }>;
    clearCart(userId: number): Promise<{
        message: string;
    }>;
}
