"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("../orders/entities/order.entity");
const order_item_entity_1 = require("../orders/entities/order-item.entity");
const product_entity_1 = require("../products/entities/product.entity");
const user_entity_1 = require("../users/entities/user.entity");
const dayjs_1 = __importDefault(require("dayjs"));
let AnalyticsService = class AnalyticsService {
    constructor(orderRepo, orderItemRepo, productRepo, userRepo) {
        this.orderRepo = orderRepo;
        this.orderItemRepo = orderItemRepo;
        this.productRepo = productRepo;
        this.userRepo = userRepo;
    }
    async getOverview() {
        const [ordersCount, usersCount, productsCount] = await Promise.all([
            this.orderRepo.count(),
            this.userRepo.count(),
            this.productRepo.count(),
        ]);
        const totalRevenue = await this.orderRepo
            .createQueryBuilder("order")
            .select("SUM(order.totalAmount)", "total")
            .where("order.status IN (:...statuses)", {
            statuses: ["paid", "completed"],
        })
            .getRawOne();
        return {
            totalRevenue: parseFloat(totalRevenue.total || 0),
            totalOrders: ordersCount,
            totalUsers: usersCount,
            totalProducts: productsCount,
        };
    }
    async getRevenueByMonth(year) {
        const results = await this.orderRepo
            .createQueryBuilder("order")
            .select("DATE_FORMAT(order.createdAt, '%Y-%m')", "month")
            .addSelect("SUM(order.totalAmount)", "total")
            .where("YEAR(order.createdAt) = :year", { year })
            .andWhere("order.status IN (:...statuses)", {
            statuses: ["paid", "completed"],
        })
            .groupBy("month")
            .orderBy("month", "ASC")
            .getRawMany();
        return results.map((r) => ({
            month: r.month,
            total: parseFloat(r.total),
        }));
    }
    async getTopProducts(limit = 5) {
        const results = await this.orderItemRepo
            .createQueryBuilder("item")
            .leftJoin("item.product", "product")
            .select("product.name", "name")
            .addSelect("SUM(item.quantity)", "sold")
            .groupBy("product.id")
            .orderBy("sold", "DESC")
            .limit(limit)
            .getRawMany();
        return results.map((p) => ({
            name: p.name,
            sold: parseInt(p.sold),
        }));
    }
    async getNewUsers(days = 30) {
        const since = (0, dayjs_1.default)().subtract(days, "day").toDate();
        const users = await this.userRepo
            .createQueryBuilder("user")
            .where("user.createdAt > :since", { since })
            .select(["user.id", "user.name", "user.email", "user.createdAt"])
            .orderBy("user.createdAt", "DESC")
            .getMany();
        return users;
    }
    async getRevenueBetween(start, end) {
        const startDate = new Date(start);
        const endDate = new Date(end);
        const result = await this.orderRepo
            .createQueryBuilder("order")
            .select("SUM(order.totalAmount)", "total")
            .where("order.status IN (:...statuses)", {
            statuses: ["paid", "completed"],
        })
            .andWhere("order.createdAt BETWEEN :start AND :end", {
            start: startDate,
            end: endDate,
        })
            .getRawOne();
        return { total: parseFloat(result.total || 0) };
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(1, (0, typeorm_1.InjectRepository)(order_item_entity_1.OrderItem)),
    __param(2, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __param(3, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map