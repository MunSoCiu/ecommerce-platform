import { Module } from "@nestjs/common";
import { UploadService } from "./upload.service";
import { UploadController } from "./upload.controller";
import { ConfigModule } from "@nestjs/config";

import { MulterModule } from "@nestjs/platform-express";
import { memoryStorage } from "multer";

import { CloudinaryService } from "../../common/services/cloudinary.service";

@Module({
  imports: [
    ConfigModule,

    // 🟦 Multer xử lý file upload (để không phải dùng app.use(multer()))
    MulterModule.register({
      storage: memoryStorage(), // Lưu tạm file trong RAM — Cloudinary xử lý rất hợp
      limits: {
        fileSize: 5 * 1024 * 1024, // Giới hạn 5MB
      },
    }),
  ],

  controllers: [UploadController],

  providers: [
    UploadService,
    CloudinaryService, // Dịch vụ upload Cloudinary
  ],

  // 🟢 Cho phép UsersModule, ProductsModule dùng CloudinaryService
  exports: [CloudinaryService],
})
export class UploadModule {}
