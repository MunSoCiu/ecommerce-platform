import { Repository } from "typeorm";
import { Order } from "../orders/entities/order.entity";
import { OrderItem } from "../orders/entities/order-item.entity";
import { Product } from "../products/entities/product.entity";
import { User } from "../users/entities/user.entity";
export declare class AnalyticsService {
    private orderRepo;
    private orderItemRepo;
    private productRepo;
    private userRepo;
    constructor(orderRepo: Repository<Order>, orderItemRepo: Repository<OrderItem>, productRepo: Repository<Product>, userRepo: Repository<User>);
    getOverview(): Promise<{
        totalRevenue: number;
        totalOrders: number;
        totalUsers: number;
        totalProducts: number;
    }>;
    getRevenueByMonth(year: number): Promise<{
        month: any;
        total: number;
    }[]>;
    getTopProducts(limit?: number): Promise<{
        name: any;
        sold: number;
    }[]>;
    getNewUsers(days?: number): Promise<User[]>;
    getRevenueBetween(start: string, end: string): Promise<{
        total: number;
    }>;
}
