import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { User, Role } from "../users/entities/user.entity";
import { Order } from "../orders/entities/order.entity";
import { Product } from "../products/entities/product.entity";

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(User) private usersRepo: Repository<User>,
    @InjectRepository(Order) private ordersRepo: Repository<Order>,
    @InjectRepository(Product) private productsRepo: Repository<Product>
  ) {}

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

  async updateUserRole(id: number, role: Role) {
    // kiểm tra role hợp lệ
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
}
