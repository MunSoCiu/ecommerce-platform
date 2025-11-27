import { registerAs } from "@nestjs/config";
import { TypeOrmModuleOptions } from "@nestjs/typeorm";

export const databaseConfig = registerAs(
  "database",
  (): TypeOrmModuleOptions => ({
    type: "mysql",
    host: process.env.DB_HOST || "ecommerce_mysql",
    port: parseInt(process.env.DB_PORT || "3306", 10),
    username: process.env.DB_USER || "ecommerce_user",
    password: process.env.DB_PASSWORD || "123456",
    database: process.env.DB_NAME || "ecommerce_platform",

    autoLoadEntities: true,

    // Chỉ sync khi chạy dev
    synchronize: process.env.NODE_ENV === "development",

    logging: process.env.NODE_ENV === "development",

    charset: "utf8mb4_unicode_ci",

    // Tránh sai lệch giờ giữa container và host
    timezone: "Z",

    // ⚡ Recommended: tăng độ ổn định kết nối
    extra: {
      connectionLimit: 20,
    },
  })
);
