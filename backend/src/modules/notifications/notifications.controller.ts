import { Controller, Get, Post, Body, Param, UseGuards } from "@nestjs/common";
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger";
import { NotificationsService } from "./notifications.service";
import { CreateNotificationDto } from "./dto/create-notification.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import { RolesGuard } from "../auth/guards/roles.guard";
import { GetUser } from "../../common/decorators/user.decorator";

@ApiTags("Notifications")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("notifications")
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get()
  async getUserNotifications(@GetUser("id") userId: number) {
    return this.notificationsService.findAllForUser(userId);
  }

  @Post("read/:id")
  async markAsRead(@Param("id") id: number) {
    return this.notificationsService.markAsRead(id);
  }

  @Roles("admin")
  @Post()
  async create(@Body() dto: CreateNotificationDto) {
    return this.notificationsService.create(dto);
  }

  @Roles("admin")
  @Post("broadcast")
  async broadcast(@Body() body: { title: string; message: string }) {
    return this.notificationsService.notifyPromotionAll(
      body.title,
      body.message
    );
  }
}
