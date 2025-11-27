import { Repository } from "typeorm";
import { Wishlist } from "./entities/wishlist.entity";
import { User } from "../users/entities/user.entity";
import { Product } from "../products/entities/product.entity";
export declare class WishlistService {
    private wishlistRepo;
    private userRepo;
    private productRepo;
    constructor(wishlistRepo: Repository<Wishlist>, userRepo: Repository<User>, productRepo: Repository<Product>);
    findAll(userId: number): Promise<Wishlist[]>;
    toggle(userId: number, productId: number): Promise<{
        message: string;
    }>;
}
