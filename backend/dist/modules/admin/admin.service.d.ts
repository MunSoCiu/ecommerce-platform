import { Repository } from "typeorm";
import { User, Role } from "../users/entities/user.entity";
import { Order } from "../orders/entities/order.entity";
import { Product } from "../products/entities/product.entity";
export declare class AdminService {
    private usersRepo;
    private ordersRepo;
    private productsRepo;
    constructor(usersRepo: Repository<User>, ordersRepo: Repository<Order>, productsRepo: Repository<Product>);
    getDashboardStats(): Promise<{
        totalUsers: number;
        totalOrders: number;
        totalRevenue: number;
        topProducts: any[];
    }>;
    getAllUsers(): Promise<User[]>;
    updateUserRole(id: number, role: Role): Promise<{
        message: string;
        user: User | null;
    }>;
}
