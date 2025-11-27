import { Injectable, Logger } from "@nestjs/common";
import {
  v2 as cloudinary,
  UploadApiResponse,
  UploadApiErrorResponse,
} from "cloudinary";
import * as streamifier from "streamifier";
import { Express } from "express";

@Injectable()
export class CloudinaryService {
  private readonly logger = new Logger(CloudinaryService.name);

  constructor() {
    // ⚙️ Cấu hình Cloudinary từ biến môi trường
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });
  }

  /**
   * 📤 Upload ảnh đơn lên Cloudinary
   */
  async uploadImage(
    file: Express.Multer.File,
    folder: string
  ): Promise<{ url: string; public_id: string; format: string }> {
    if (!file || !file.buffer) {
      throw new Error("Không có file hoặc file rỗng để upload");
    }

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder, resource_type: "image" },
        (error?: UploadApiErrorResponse, result?: UploadApiResponse) => {
          if (error) {
            this.logger.error("Lỗi upload Cloudinary:", error.message);
            return reject(error);
          }
          if (!result) {
            return reject(new Error("Không nhận được phản hồi từ Cloudinary"));
          }

          resolve({
            url: result.secure_url,
            public_id: result.public_id,
            format: result.format,
          });
        }
      );

      streamifier.createReadStream(file.buffer).pipe(uploadStream);
    });
  }

  /**
   * 📦 Upload nhiều ảnh cùng lúc
   */
  async uploadMultiple(
    files: Express.Multer.File[],
    folder: string
  ): Promise<{ url: string; public_id: string; format: string }[]> {
    if (!files || files.length === 0) {
      throw new Error("Không có file nào để upload");
    }

    const results = await Promise.all(
      files.map((file) => this.uploadImage(file, folder))
    );

    return results.map((r) => ({
      url: r.url,
      public_id: r.public_id,
      format: r.format,
    }));
  }

  /**
   * 🗑️ Xóa ảnh theo publicId
   */
  async deleteImage(publicId: string) {
    if (!publicId) throw new Error("Thiếu publicId để xóa ảnh");

    try {
      const result = await cloudinary.uploader.destroy(publicId);
      return { message: "Đã xóa ảnh", result };
    } catch (error: any) {
      this.logger.error("Lỗi khi xóa ảnh:", error.message);
      throw error;
    }
  }

  /**
   * 🗑️ Xóa nhiều ảnh cùng lúc
   */
  async deleteMultiple(publicIds: string[]) {
    if (!publicIds || publicIds.length === 0)
      throw new Error("Thiếu danh sách publicId để xóa");

    try {
      const result = await cloudinary.api.delete_resources(publicIds);
      return { message: "Đã xóa nhiều ảnh", result };
    } catch (error: any) {
      this.logger.error("Lỗi khi xóa nhiều ảnh:", error.message);
      throw error;
    }
  }

  /**
   * 🔄 Lấy URL resize ảnh (thumbnail)
   */
  getResizedUrl(url: string, width = 400, height = 400): string {
    if (!url.includes("/upload/")) return url;
    return url.replace(
      "/upload/",
      `/upload/w_${width},h_${height},c_fill,q_auto,f_auto/`
    );
  }

  /**
   * ⚡ Lấy URL ảnh tối ưu dung lượng (cho web/app)
   */
  getOptimizedUrl(url: string): string {
    if (!url.includes("/upload/")) return url;
    return url.replace("/upload/", "/upload/q_auto,f_auto/");
  }
}
