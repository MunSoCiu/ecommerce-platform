import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Patch,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger";
import { OrdersService } from "./orders.service";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import { GetUser } from "../../common/decorators/user.decorator";
import { CreateOrderDto } from "./dto/create-order.dto";

@ApiTags("Orders")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("orders")
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  async findAll(@GetUser("role") role: string, @GetUser("id") userId: number) {
    return this.ordersService.findAll(role, userId);
  }

  @Get(":id")
  async findOne(
    @Param("id") id: number,
    @GetUser("id") userId: number,
    @GetUser("role") role: string
  ) {
    return this.ordersService.findOne(id, userId, role);
  }

  @Post()
  async create(@GetUser("id") userId: number, @Body() dto: CreateOrderDto) {
    return this.ordersService.createOrder(userId, dto);
  }

  @Roles("admin")
  @Patch(":id/status")
  async updateStatus(@Param("id") id: number, @Body("status") status: string) {
    return this.ordersService.updateStatus(id, status);
  }
}
