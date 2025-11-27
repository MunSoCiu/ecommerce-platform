import { OrdersService } from "./orders.service";
import { CreateOrderDto } from "./dto/create-order.dto";
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    findAll(role: string, userId: number): Promise<import("./entities/order.entity").Order[]>;
    findOne(id: number, userId: number, role: string): Promise<import("./entities/order.entity").Order>;
    create(userId: number, dto: CreateOrderDto): Promise<{
        order: import("./entities/order.entity").Order;
        paymentUrl: any;
    }>;
    updateStatus(id: number, status: string): Promise<import("./entities/order.entity").Order>;
}
