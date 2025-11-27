import { AnalyticsService } from "./analytics.service";
export declare class AnalyticsController {
    private readonly analyticsService;
    constructor(analyticsService: AnalyticsService);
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
    getTopProducts(limit: number): Promise<{
        name: any;
        sold: number;
    }[]>;
    getNewUsers(days: number): Promise<import("../users/entities/user.entity").User[]>;
    getRevenueRange(start: string, end: string): Promise<{
        total: number;
    }>;
}
