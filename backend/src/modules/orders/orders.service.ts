import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Order } from "./entities/order.entity";
import { OrderItem } from "./entities/order-item.entity";
import { CartItem } from "../cart/entities/cart-item.entity";
import { Product } from "../products/entities/product.entity";
import { User } from "../users/entities/user.entity";
import { CreateOrderDto } from "./dto/create-order.dto";
import { PaymentsService } from "../payments/payments.service";

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,

    @InjectRepository(OrderItem)
    private readonly orderItemRepo: Repository<OrderItem>,

    @InjectRepository(CartItem)
    private readonly cartRepo: Repository<CartItem>,

    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,

    @InjectRepository(User)
    private readonly userRepo: Repository<User>,

    private readonly paymentsService: PaymentsService
  ) {}

  async findAll(role: string, userId: number) {
    if (role === "admin") {
      return this.orderRepo.find({
        relations: ["user", "items", "items.product"],
      });
    }

    return this.orderRepo.find({
      where: { user: { id: userId } },
      relations: ["items", "items.product"],
    });
  }

  async findOne(id: number, userId: number, role: string) {
    const order = await this.orderRepo.findOne({
      where: { id },
      relations: ["user", "items", "items.product"],
    });

    if (!order) throw new NotFoundException("Không tìm thấy đơn hàng");

    if (role !== "admin" && order.user?.id !== userId) {
      throw new BadRequestException("Không được phép truy cập");
    }

    return order;
  }

  async createOrder(userId: number, dto: CreateOrderDto) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException("Không tìm thấy người dùng");

    const cartItems = await this.cartRepo.find({
      where: { userid: { id: userId } },
      relations: ["product"],
    });

    if (cartItems.length === 0) {
      throw new BadRequestException("Giỏ hàng trống");
    }

    // ✅ Tính tổng tiền & kiểm tra tồn kho
    let totalAmount = 0;
    for (const item of cartItems) {
      if (item.quantity > item.product.stock) {
        throw new BadRequestException(
          `Sản phẩm ${item.product.title} vượt quá tồn kho`
        );
      }
      totalAmount += Number(item.product.price) * item.quantity;
    }

    // ✅ Tạo đơn hàng
    const order = this.orderRepo.create({
      user, // đã chắc chắn có
      totalAmount,
      shippingAddress: dto.shippingAddress,
      paymentMethod: dto.paymentMethod || "MOMO",
      status: "pending",
    });

    const savedOrder = await this.orderRepo.save(order);

    // ✅ Tạo danh sách item cho đơn hàng
    const orderItems = cartItems.map((cart) =>
      this.orderItemRepo.create({
        order: savedOrder,
        product: cart.product,
        quantity: cart.quantity,
        price: cart.product.price,
      })
    );

    await this.orderItemRepo.save(orderItems);

    // ✅ Giảm tồn kho
    for (const item of cartItems) {
      item.product.stock -= item.quantity;
      await this.productRepo.save(item.product);
    }

    // ✅ Xóa giỏ hàng sau khi đặt
    await this.cartRepo.remove(cartItems);

    // ✅ Gọi Momo Payment API
    const payment = await this.paymentsService.createMomoPayment(savedOrder);

    return { order: savedOrder, paymentUrl: payment.payUrl };
  }

  async updateStatus(orderId: number, status: string) {
    const order = await this.orderRepo.findOne({ where: { id: orderId } });
    if (!order) throw new NotFoundException("Không tìm thấy đơn hàng");

    order.status = status as any;
    return this.orderRepo.save(order);
  }
}
