import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Wishlist } from "./entities/wishlist.entity";
import { User } from "../users/entities/user.entity";
import { Product } from "../products/entities/product.entity";

@Injectable()
export class WishlistService {
  constructor(
    @InjectRepository(Wishlist) private wishlistRepo: Repository<Wishlist>,
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Product) private productRepo: Repository<Product>
  ) {}

  async findAll(userId: number) {
    return this.wishlistRepo.find({
      where: { user: { id: userId } },
      relations: ["product"],
    });
  }

  async toggle(userId: number, productId: number) {
    const existing = await this.wishlistRepo.findOne({
      where: { user: { id: userId }, product: { id: productId } },
      relations: ["product", "user"],
    });
    if (existing) {
      await this.wishlistRepo.remove(existing);
      return { message: "Đã xóa khỏi danh sách yêu thích" };
    } else {
      const user = await this.userRepo.findOne({ where: { id: userId } });
      if (!user) {
        throw new NotFoundException("Người dùng không tồn tại");
      }
      const product = await this.productRepo.findOne({
        where: { id: productId },
      });
      if (!product) {
        throw new NotFoundException("Sản phẩm không tồn tại");
      }
      const wishlistItem = this.wishlistRepo.create({ user, product });
      await this.wishlistRepo.save(wishlistItem);
      return { message: "Đã thêm vào danh sách yêu thích" };
    }
  }
}
