import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
} from "@nestjs/common";
import {
  ApiTags,
  ApiBearerAuth,
  ApiConsumes,
  ApiBody,
  ApiOperation,
} from "@nestjs/swagger";
import { FileInterceptor } from "@nestjs/platform-express";
import { UsersService } from "./users.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import { GetUser } from "../../common/decorators/user.decorator";
import { Public } from "../../common/decorators/public.decorator";
import { CloudinaryService } from "../../common/services/cloudinary.service"; // ✅ CHUẨN NHẤT
import { Express } from "express";

@ApiTags("Users")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("users")
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly cloudinaryService: CloudinaryService
  ) {}

  // 👑 Admin: Lấy toàn bộ danh sách user
  @Roles("admin")
  @Get()
  @ApiOperation({ summary: "Lấy danh sách người dùng (Admin)" })
  findAll() {
    return this.usersService.findAll();
  }

  // 👑 Admin: Tạo tài khoản mới
  @Roles("admin")
  @Post()
  @ApiOperation({ summary: "Tạo người dùng mới (Admin)" })
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  // 👤 Lấy thông tin cá nhân
  @Get("me")
  @ApiOperation({ summary: "Lấy thông tin người dùng hiện tại" })
  getProfile(@GetUser("id") userId: number) {
    return this.usersService.findOne(userId);
  }

  // ✏️ Cập nhật hồ sơ cá nhân
  @Patch("me")
  @ApiOperation({ summary: "Cập nhật hồ sơ người dùng" })
  async updateProfile(@GetUser("id") userId: number, @Body() body: any) {
    return this.usersService.updateProfile(userId, body);
  }

  // 🖼️ Upload avatar
  @Post("avatar")
  @ApiConsumes("multipart/form-data")
  @UseInterceptors(FileInterceptor("file"))
  @ApiBody({
    description: "Upload ảnh đại diện người dùng",
    schema: {
      type: "object",
      properties: {
        file: { type: "string", format: "binary" },
      },
    },
  })
  @ApiOperation({ summary: "Upload ảnh đại diện (avatar)" })
  async uploadAvatar(
    @UploadedFile() file: Express.Multer.File,
    @GetUser("id") userId: number
  ) {
    if (!file) {
      throw new BadRequestException("Không có file để upload");
    }

    const uploaded = await this.cloudinaryService.uploadImage(file, "avatars");

    return this.usersService.updateProfile(userId, {
      avatar: uploaded.url, // ✅ `CloudinaryService` trả về `url` chứ không phải `secure_url`
    });
  }

  // 🗑️ Xóa người dùng
  @Roles("admin")
  @Delete(":id")
  @ApiOperation({ summary: "Xóa người dùng (Admin)" })
  remove(@Param("id") id: number, @GetUser("role") role: string) {
    return this.usersService.remove(id, role);
  }
}
