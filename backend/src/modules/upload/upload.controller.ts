import {
  Controller,
  Post,
  Delete,
  UploadedFile,
  UploadedFiles,
  UseInterceptors,
  Body,
} from "@nestjs/common";
import { ApiTags, ApiConsumes, ApiBody, ApiOperation } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { CloudinaryService } from "../../common/services/cloudinary.service";
import { Public } from "../../common/decorators/public.decorator";
import { UploadDto } from "./dto/upload.dto";
import { Express } from "express";

@ApiTags("Upload")
@Controller("upload")
export class UploadController {
  constructor(private readonly cloudinaryService: CloudinaryService) {}

  /**
   * 📤 Upload 1 ảnh lên Cloudinary
   */
  @Public()
  @Post("single")
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    description: "Upload 1 file hình ảnh lên Cloudinary",
    schema: {
      type: "object",
      properties: {
        folder: { type: "string", example: "products" },
        file: { type: "string", format: "binary" },
      },
    },
  })
  @ApiOperation({ summary: "Upload 1 ảnh lên Cloudinary" })
  @UseInterceptors(FileInterceptor("file"))
  async uploadSingle(
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: UploadDto
  ) {
    if (!file) {
      throw new Error("Không có file để upload");
    }
    return this.cloudinaryService.uploadImage(file, dto.folder || "general");
  }

  /**
   * 📦 Upload nhiều ảnh lên Cloudinary
   */
  @Public()
  @Post("multiple")
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    description: "Upload nhiều file hình ảnh lên Cloudinary",
    schema: {
      type: "object",
      properties: {
        folder: { type: "string", example: "products" },
        files: {
          type: "array",
          items: { type: "string", format: "binary" },
        },
      },
    },
  })
  @ApiOperation({ summary: "Upload nhiều ảnh lên Cloudinary" })
  @UseInterceptors(FilesInterceptor("files"))
  async uploadMultiple(
    @UploadedFiles() files: Express.Multer.File[],
    @Body() dto: UploadDto
  ) {
    if (!files || files.length === 0) {
      throw new Error("Không có file nào để upload");
    }
    return this.cloudinaryService.uploadMultiple(
      files,
      dto.folder || "general"
    );
  }

  /**
   * 🗑️ Xóa ảnh theo publicId
   */
  @Public()
  @Delete()
  @ApiOperation({ summary: "Xóa ảnh khỏi Cloudinary bằng publicId" })
  async deleteFile(@Body("publicId") publicId: string) {
    if (!publicId) {
      throw new Error("Thiếu publicId để xóa ảnh");
    }
    return this.cloudinaryService.deleteImage(publicId);
  }
}
