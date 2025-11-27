import { Repository } from "typeorm";
import { Order } from "../orders/entities/order.entity";
import { ConfigService } from "@nestjs/config";
export declare class PaymentsService {
    private orderRepo;
    private configService;
    private readonly logger;
    constructor(orderRepo: Repository<Order>, configService: ConfigService);
    createMomoPayment(order: Order): Promise<{
        payUrl: any;
        orderId: string;
    }>;
    handleMomoCallback(query: any): Promise<{
        message: string;
        orderId: number;
        resultCode?: undefined;
    } | {
        message: string;
        resultCode: any;
        orderId?: undefined;
    }>;
}
