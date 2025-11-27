import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Review } from "./entities/review.entity";
import { Product } from "../products/entities/product.entity";
import { User } from "../users/entities/user.entity";
import { CreateReviewDto } from "./dto/create-review.dto";

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewRepo: Repository<Review>,

    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,

    @InjectRepository(User)
    private readonly userRepo: Repository<User>
  ) {}

  /**
   * 📦 Lấy toàn bộ đánh giá của một sản phẩm
   */
  async findAllForProduct(productId: number) {
    return this.reviewRepo.find({
      where: { product: { id: productId } },
      relations: ["user"],
      order: { createdAt: "DESC" },
    });
  }

  /**
   * ✍️ Người dùng tạo đánh giá cho sản phẩm
   */
  async create(userId: number, dto: CreateReviewDto) {
    const product = await this.productRepo.findOne({
      where: { id: dto.productId },
    });
    if (!product) {
      throw new NotFoundException("Không tìm thấy sản phẩm");
    }

    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException("Không tìm thấy người dùng");
    }

    // ✅ Kiểm tra xem user đã review sản phẩm chưa
    const existing = await this.reviewRepo.findOne({
      where: { user: { id: userId }, product: { id: dto.productId } },
    });
    if (existing) {
      throw new BadRequestException("Bạn đã đánh giá sản phẩm này rồi");
    }

    // ✅ Tạo review mới
    const review = this.reviewRepo.create({
      rating: dto.rating,
      comment: dto.comment,
      product,
      user,
    });

    return this.reviewRepo.save(review);
  }

  /**
   * ❌ Xóa review (theo quyền hoặc chủ sở hữu)
   */
  async delete(id: number, userId: number, role: string) {
    const review = await this.reviewRepo.findOne({
      where: { id },
      relations: ["user"],
    });

    if (!review) {
      throw new NotFoundException("Không tìm thấy đánh giá");
    }

    if (role !== "admin" && review.user?.id !== userId) {
      throw new BadRequestException("Không thể xóa đánh giá của người khác");
    }

    await this.reviewRepo.remove(review);
    return { message: "Đã xóa đánh giá" };
  }
}
