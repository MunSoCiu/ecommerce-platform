import { WishlistService } from "./wishlist.service";
export declare class WishlistController {
    private readonly wishlistService;
    constructor(wishlistService: WishlistService);
    getWishlist(userId: number): Promise<import("./entities/wishlist.entity").Wishlist[]>;
    toggle(userId: number, productId: number): Promise<{
        message: string;
    }>;
}
