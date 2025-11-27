import { Repository } from "typeorm";
import { Review } from "./entities/review.entity";
import { Product } from "../products/entities/product.entity";
import { User } from "../users/entities/user.entity";
import { CreateReviewDto } from "./dto/create-review.dto";
export declare class ReviewsService {
    private readonly reviewRepo;
    private readonly productRepo;
    private readonly userRepo;
    constructor(reviewRepo: Repository<Review>, productRepo: Repository<Product>, userRepo: Repository<User>);
    findAllForProduct(productId: number): Promise<Review[]>;
    create(userId: number, dto: CreateReviewDto): Promise<Review>;
    delete(id: number, userId: number, role: string): Promise<{
        message: string;
    }>;
}
