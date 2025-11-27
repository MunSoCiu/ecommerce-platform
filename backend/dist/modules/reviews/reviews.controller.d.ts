import { ReviewsService } from "./reviews.service";
import { CreateReviewDto } from "./dto/create-review.dto";
export declare class ReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: ReviewsService);
    getReviews(productId: number): Promise<import("./entities/review.entity").Review[]>;
    create(userId: number, dto: CreateReviewDto): Promise<import("./entities/review.entity").Review>;
    remove(id: number, userId: number, role: string): Promise<{
        message: string;
    }>;
}
