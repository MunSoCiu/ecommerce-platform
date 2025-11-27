import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Notification } from "./entities/notification.entity";
import { CreateNotificationDto } from "./dto/create-notification.dto";
import { User } from "../users/entities/user.entity";
import { NotificationsGateway } from "./notifications.gateway";

@Injectable()
export class NotificationsService {
  constructor(
    @InjectRepository(Notification)
    private readonly notificationRepo: Repository<Notification>,

    @InjectRepository(User)
    private readonly userRepo: Repository<User>,

    private readonly gateway: NotificationsGateway
  ) {}

  async findAllForUser(userId: number) {
    return this.notificationRepo.find({
      where: { user: { id: userId } },
      order: { createdAt: "DESC" },
    });
  }

  async create(dto: CreateNotificationDto) {
    const user = dto.userId
      ? await this.userRepo.findOne({ where: { id: dto.userId } })
      : null;

    const notification = this.notificationRepo.create({
      title: dto.title,
      message: dto.message,
      type: dto.type,
      user: user || undefined, // ✅ fix: tránh null
    });

    const saved = await this.notificationRepo.save(notification);

    // ✅ gửi real-time qua WebSocket
    if (user?.id) {
      this.gateway.sendToUser(user.id, saved);
    } else {
      this.gateway.broadcast(saved);
    }

    return saved;
  }

  async markAsRead(id: number) {
    const notification = await this.notificationRepo.findOne({ where: { id } });
    if (!notification) {
      return { message: "Không tìm thấy thông báo" };
    }
    notification.isRead = true;
    return this.notificationRepo.save(notification);
  }

  async notifyOrderStatus(userId: number, orderStatus: string) {
    return this.create({
      userId,
      title: `Đơn hàng ${orderStatus}`,
      message: `Đơn hàng của bạn hiện ở trạng thái: ${orderStatus}`,
      type: "order",
    });
  }

  async notifyPromotionAll(title: string, message: string) {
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
}
