import { Repository } from "typeorm";
import { Notification } from "./entities/notification.entity";
import { CreateNotificationDto } from "./dto/create-notification.dto";
import { User } from "../users/entities/user.entity";
import { NotificationsGateway } from "./notifications.gateway";
export declare class NotificationsService {
    private readonly notificationRepo;
    private readonly userRepo;
    private readonly gateway;
    constructor(notificationRepo: Repository<Notification>, userRepo: Repository<User>, gateway: NotificationsGateway);
    findAllForUser(userId: number): Promise<Notification[]>;
    create(dto: CreateNotificationDto): Promise<Notification>;
    markAsRead(id: number): Promise<Notification | {
        message: string;
    }>;
    notifyOrderStatus(userId: number, orderStatus: string): Promise<Notification>;
    notifyPromotionAll(title: string, message: string): Promise<{
        message: string;
    }>;
}
