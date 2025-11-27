import { NotificationsService } from "./notifications.service";
import { CreateNotificationDto } from "./dto/create-notification.dto";
export declare class NotificationsController {
    private readonly notificationsService;
    constructor(notificationsService: NotificationsService);
    getUserNotifications(userId: number): Promise<import("./entities/notification.entity").Notification[]>;
    markAsRead(id: number): Promise<import("./entities/notification.entity").Notification | {
        message: string;
    }>;
    create(dto: CreateNotificationDto): Promise<import("./entities/notification.entity").Notification>;
    broadcast(body: {
        title: string;
        message: string;
    }): Promise<{
        message: string;
    }>;
}
