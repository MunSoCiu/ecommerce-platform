import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  UploadedFiles,
  UseInterceptors,
} from "@nestjs/common";
import { ApiTags, ApiBearerAuth, ApiConsumes } from "@nestjs/swagger";
import { FileFieldsInterceptor } from "@nestjs/platform-express";
import { ProductsService } from "./products.service";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import { Public } from "../../common/decorators/public.decorator";
import { Express } from "express";

@ApiTags("Products")
@Controller("products")
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Public()
  @Get()
  findAll(
    @Query("search") search?: string,
    @Query("page") page?: number,
    @Query("limit") limit?: number
  ) {
    return this.productsService.findAll(search, Number(page), Number(limit));
  }

  @Public()
  @Get(":id")
  findOne(@Param("id") id: number) {
    return this.productsService.findOne(id);
  }

  // 🔹 Tạo sản phẩm mới (hỗ trợ nhiều ảnh)
  @Roles("admin")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Post()
  @ApiBearerAuth()
  @ApiConsumes("multipart/form-data")
  @UseInterceptors(FileFieldsInterceptor([{ name: "files", maxCount: 5 }]))
  create(
    @UploadedFiles() files: { files?: Express.Multer.File[] },
    @Body() dto: CreateProductDto
  ) {
    // Truyền mảng files vào service để upload
    return this.productsService.create(dto, files?.files);
  }

  // 🔹 Cập nhật sản phẩm (có thể upload ảnh mới)
  @Roles("admin")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Patch(":id")
  @ApiBearerAuth()
  @ApiConsumes("multipart/form-data")
  @UseInterceptors(FileFieldsInterceptor([{ name: "files", maxCount: 5 }]))
  update(
    @Param("id") id: number,
    @Body() dto: UpdateProductDto,
    @UploadedFiles() files: { files?: Express.Multer.File[] }
  ) {
    return this.productsService.update(id, dto, files?.files);
  }

  @Roles("admin")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Delete(":id")
  remove(@Param("id") id: number) {
    return this.productsService.remove(id);
  }

  @Public()
  @Get(":id/recommendations")
  getRecommendations(@Param("id") id: number) {
    return this.productsService.getRecommendations(id);
  }
}
