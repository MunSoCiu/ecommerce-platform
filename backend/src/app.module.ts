import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { RedisModule } from "@nestjs-modules/ioredis";
import { BullModule } from "@nestjs/bull";
import { APP_FILTER, APP_INTERCEPTOR } from "@nestjs/core";

// Configs
import { databaseConfig } from "./config/database.config";
import jwtConfig from "./config/jwt.config";
import cloudinaryConfig from "./config/cloudinary.config";
import momoConfig from "./config/momo.config";
import { redisConfig } from "./config/redis.config";

// Common
import { HttpExceptionFilter } from "./common/filters/http-exception.filter";
import { TransformInterceptor } from "./common/interceptors/transform.interceptor";

// Modules
import { AuthModule } from "./modules/auth/auth.module";
import { UsersModule } from "./modules/users/users.module";
import { ProductsModule } from "./modules/products/products.module";
import { CategoriesModule } from "./modules/categories/categories.module";
import { CartModule } from "./modules/cart/cart.module";
import { OrdersModule } from "./modules/orders/orders.module";
import { PaymentsModule } from "./modules/payments/payments.module";
import { UploadModule } from "./modules/upload/upload.module";
import { AiModule } from "./modules/ai/ai.module";
import { NotificationsModule } from "./modules/notifications/notifications.module";
import { AnalyticsModule } from "./modules/analytics/analytics.module";
import { AdminModule } from "./modules/admin/admin.module";

@Module({
  imports: [
    /** --------------------------------------------------
     *  🌍 CONFIG GLOBAL
     *  Auto load: .env.development / .env.production
     * -------------------------------------------------- */

    ConfigModule.forRoot({
      isGlobal: true,
      load: [
        databaseConfig,
        jwtConfig,
        cloudinaryConfig,
        momoConfig,
        redisConfig,
      ],

      envFilePath: [`.env.${process.env.NODE_ENV || "development"}`, ".env"],
    }),

    /** --------------------------------------------------
     *  🛢️ MYSQL (TypeORM)
     *  Dùng lại databaseConfig
     *  Docker → host: mysql
     * -------------------------------------------------- */
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        configService.get("database")!, // lấy cấu hình từ databaseConfig
    }),

    /** --------------------------------------------------
     *  🔥 REDIS
     *  Hoạt động tốt trong docker vì host = 'redis'
     * -------------------------------------------------- */
    RedisModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: "single",
        options: {
          host: configService.get<string>("REDIS_HOST") || "redis",
          port: parseInt(configService.get<string>("REDIS_PORT") || "6379"),
        },
      }),
    }),

    /** --------------------------------------------------
     *  🐂 BULL QUEUE
     * -------------------------------------------------- */
    BullModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        redis: {
          host: configService.get<string>("REDIS_HOST") || "redis",
          port: parseInt(configService.get<string>("REDIS_PORT") || "6379"),
        },
      }),
    }),

    // Feature modules
    AuthModule,
    UsersModule,
    ProductsModule,
    CategoriesModule,
    CartModule,
    OrdersModule,
    PaymentsModule,
    UploadModule,
    AiModule,
    NotificationsModule,
    AnalyticsModule,
    AdminModule,
  ],

  providers: [
    { provide: APP_FILTER, useClass: HttpExceptionFilter },
    { provide: APP_INTERCEPTOR, useClass: TransformInterceptor },
  ],
})
export class AppModule {}
