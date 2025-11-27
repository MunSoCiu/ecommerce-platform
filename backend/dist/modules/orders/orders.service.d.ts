import { Repository } from "typeorm";
import { Order } from "./entities/order.entity";
import { OrderItem } from "./entities/order-item.entity";
import { CartItem } from "../cart/entities/cart-item.entity";
import { Product } from "../products/entities/product.entity";
import { User } from "../users/entities/user.entity";
import { CreateOrderDto } from "./dto/create-order.dto";
import { PaymentsService } from "../payments/payments.service";
export declare class OrdersService {
    private readonly orderRepo;
    private readonly orderItemRepo;
    private readonly cartRepo;
    private readonly productRepo;
    private readonly userRepo;
    private readonly paymentsService;
    constructor(orderRepo: Repository<Order>, orderItemRepo: Repository<OrderItem>, cartRepo: Repository<CartItem>, productRepo: Repository<Product>, userRepo: Repository<User>, paymentsService: PaymentsService);
    findAll(role: string, userId: number): Promise<Order[]>;
    findOne(id: number, userId: number, role: string): Promise<Order>;
    createOrder(userId: number, dto: CreateOrderDto): Promise<{
        order: Order;
        paymentUrl: any;
    }>;
    updateStatus(orderId: number, status: string): Promise<Order>;
}
