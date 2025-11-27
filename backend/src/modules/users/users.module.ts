import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsersService } from "./users.service";
import { UsersController } from "./users.controller";
import { User } from "./entities/user.entity";
import { CloudinaryModule } from "../../common/services/cloudinary.module";
@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    CloudinaryModule, // <-- THÊM DÒNG NÀY
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
