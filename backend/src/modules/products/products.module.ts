import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ProductsService } from "./products.service";
import { ProductsController } from "./products.controller";
import { Product } from "./entities/product.entity";
import { CloudinaryService } from "../upload/upload.service";
import { AiService } from "../ai/ai.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([Product]), // ⚡ Đăng ký entity Product với TypeORM
  ],
  controllers: [ProductsController],
  providers: [
    ProductsService,
    CloudinaryService, // ⚡ Cung cấp service upload ảnh
    AiService, // ⚡ Cung cấp service AI
  ],
  exports: [ProductsService], // ⚡ Cho phép module khác import và sử dụng
})
export class ProductsModule {}
