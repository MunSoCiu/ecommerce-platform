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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../users/entities/user.entity");
const order_entity_1 = require("../orders/entities/order.entity");
const product_entity_1 = require("../products/entities/product.entity");
let AdminService = class AdminService {
    constructor(usersRepo, ordersRepo, productsRepo) {
        this.usersRepo = usersRepo;
        this.ordersRepo = ordersRepo;
        this.productsRepo = productsRepo;
    }
    async getDashboardStats() {
        const totalUsers = await this.usersRepo.count();
        const totalOrders = await this.ordersRepo.count();
        const totalRevenue = await this.ordersRepo
            .createQueryBuilder("order")
            .select("SUM(order.totalAmount)", "sum")
            .getRawOne()
            .then((r) => Number(r.sum || 0));
        const topProducts = await this.productsRepo
            .createQueryBuilder("product")
            .leftJoin("product.orderItems", "order_item")
            .select("product.id", "id")
            .addSelect("product.name", "name")
            .addSelect("SUM(order_item.quantity)", "sales")
            .groupBy("product.id")
            .orderBy("sales", "DESC")
            .limit(5)
            .getRawMany();
        return {
            totalUsers,
            totalOrders,
            totalRevenue,
            topProducts,
        };
    }
    async getAllUsers() {
        return this.usersRepo.find();
    }
    async updateUserRole(id, role) {
        if (!["admin", "user"].includes(role)) {
            throw new Error("Invalid role");
        }
        await this.usersRepo.update(id, { role });
        const updatedUser = await this.usersRepo.findOneBy({ id });
        return {
            message: "User role updated!",
            user: updatedUser,
        };
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(2, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], AdminService);
//# sourceMappingURL=admin.service.js.map