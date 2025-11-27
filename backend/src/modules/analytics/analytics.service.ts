import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, Between, Raw } from "typeorm";
import { Order } from "../orders/entities/order.entity";
import { OrderItem } from "../orders/entities/order-item.entity";
import { Product } from "../products/entities/product.entity";
import { User } from "../users/entities/user.entity";
import dayjs from "dayjs";

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    @InjectRepository(OrderItem) private orderItemRepo: Repository<OrderItem>,
    @InjectRepository(Product) private productRepo: Repository<Product>,
    @InjectRepository(User) private userRepo: Repository<User>
  ) {}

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

  async getRevenueByMonth(year: number) {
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
    const since = dayjs().subtract(days, "day").toDate();
    const users = await this.userRepo
      .createQueryBuilder("user")
      .where("user.createdAt > :since", { since })
      .select(["user.id", "user.name", "user.email", "user.createdAt"])
      .orderBy("user.createdAt", "DESC")
      .getMany();

    return users;
  }

  async getRevenueBetween(start: string, end: string) {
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
}
