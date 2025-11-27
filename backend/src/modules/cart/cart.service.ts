import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CartItem } from "./entities/cart-item.entity";
import { Product } from "../products/entities/product.entity";
import { User } from "../users/entities/user.entity";
import { AddToCartDto } from "./dto/add-to-cart.dto";

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(CartItem) private cartRepo: Repository<CartItem>,
    @InjectRepository(Product) private productRepo: Repository<Product>,
    @InjectRepository(User) private userRepo: Repository<User>
  ) {}

  async getCart(userId: number) {
    const items = await this.cartRepo.find({
      where: { userid: { id: userId } },
      relations: ["product"],
    });

    const total = items.reduce(
      (sum, i) => sum + Number(i.product.price) * i.quantity,
      0
    );
    return { items, total };
  }

  async addToCart(userId: number, dto: AddToCartDto) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    const product = await this.productRepo.findOne({
      where: { id: dto.productId },
    });

    if (!user || !product)
      throw new NotFoundException("Không tìm thấy người dùng hoặc sản phẩm");
    if (dto.quantity > product.stock)
      throw new BadRequestException("Số lượng vượt quá tồn kho");

    let cartItem = await this.cartRepo.findOne({
      where: { userid: { id: userId }, product: { id: product.id } },
      relations: ["product", "user"],
    });

    if (cartItem) {
      cartItem.quantity += dto.quantity;
      if (cartItem.quantity > product.stock)
        throw new BadRequestException("Vượt quá số lượng hàng tồn");
    } else {
      cartItem = this.cartRepo.create({
        userid: user,
        product,
        quantity: dto.quantity,
      });
    }

    return this.cartRepo.save(cartItem);
  }

  async updateQuantity(userId: number, productId: number, quantity: number) {
    const item = await this.cartRepo.findOne({
      where: { userid: { id: userId }, product: { id: productId } },
      relations: ["product"],
    });
    if (!item) throw new NotFoundException("Sản phẩm không có trong giỏ hàng");

    if (quantity <= 0) {
      await this.cartRepo.remove(item);
      return { message: "Đã xóa sản phẩm khỏi giỏ hàng" };
    }

    if (quantity > item.product.stock) {
      throw new BadRequestException("Vượt quá số lượng tồn kho");
    }

    item.quantity = quantity;
    return this.cartRepo.save(item);
  }

  async removeFromCart(userId: number, productId: number) {
    const item = await this.cartRepo.findOne({
      where: { userid: { id: userId }, product: { id: productId } },
    });
    if (!item)
      throw new NotFoundException("Không tìm thấy sản phẩm trong giỏ hàng");
    await this.cartRepo.remove(item);
    return { message: "Đã xóa sản phẩm khỏi giỏ hàng" };
  }

  async clearCart(userId: number) {
    const items = await this.cartRepo.find({
      where: { userid: { id: userId } },
    });
    await this.cartRepo.remove(items);
    return { message: "Đã xóa toàn bộ giỏ hàng" };
  }
}
