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
exports.NotificationsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const notification_entity_1 = require("./entities/notification.entity");
const user_entity_1 = require("../users/entities/user.entity");
const notifications_gateway_1 = require("./notifications.gateway");
let NotificationsService = class NotificationsService {
    constructor(notificationRepo, userRepo, gateway) {
        this.notificationRepo = notificationRepo;
        this.userRepo = userRepo;
        this.gateway = gateway;
    }
    async findAllForUser(userId) {
        return this.notificationRepo.find({
            where: { user: { id: userId } },
            order: { createdAt: "DESC" },
        });
    }
    async create(dto) {
        const user = dto.userId
            ? await this.userRepo.findOne({ where: { id: dto.userId } })
            : null;
        const notification = this.notificationRepo.create({
            title: dto.title,
            message: dto.message,
            type: dto.type,
            user: user || undefined,
        });
        const saved = await this.notificationRepo.save(notification);
        if (user === null || user === void 0 ? void 0 : user.id) {
            this.gateway.sendToUser(user.id, saved);
        }
        else {
            this.gateway.broadcast(saved);
        }
        return saved;
    }
    async markAsRead(id) {
        const notification = await this.notificationRepo.findOne({ where: { id } });
        if (!notification) {
            return { message: "Không tìm thấy thông báo" };
        }
        notification.isRead = true;
        return this.notificationRepo.save(notification);
    }
    async notifyOrderStatus(userId, orderStatus) {
        return this.create({
            userId,
            title: `Đơn hàng ${orderStatus}`,
            message: `Đơn hàng của bạn hiện ở trạng thái: ${orderStatus}`,
            type: "order",
        });
    }
    async notifyPromotionAll(title, message) {
        const users = await this.userRepo.find();
        for (const u of users) {
            await this.create({
                title,
                message,
                userId: u.id,
                type: "promo",
            });
        }
        return {
            message: "Đã gửi thông báo khuyến mãi cho tất cả người dùng",
        };
    }
};
exports.NotificationsService = NotificationsService;
exports.NotificationsService = NotificationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(notification_entity_1.Notification)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        notifications_gateway_1.NotificationsGateway])
], NotificationsService);
//# sourceMappingURL=notifications.service.js.map