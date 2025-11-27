import { AdminService } from "./admin.service";
import { UpdateUserRoleDto } from "../admin/dto/update-role.dto";
export declare class AdminController {
    private readonly adminService;
    constructor(adminService: AdminService);
    getDashboardStats(): Promise<{
        totalUsers: number;
        totalOrders: number;
        totalRevenue: number;
        topProducts: any[];
    }>;
    getAllUsers(): Promise<import("../users/entities/user.entity").User[]>;
    updateUserRole(id: number, updateUserRoleDto: UpdateUserRoleDto): Promise<{
        message: string;
        user: import("../users/entities/user.entity").User | null;
    }>;
}
