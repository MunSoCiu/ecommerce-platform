import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, ILike } from "typeorm";
import { Product } from "./entities/product.entity";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import { CloudinaryService } from "../upload/upload.service";
import { AiService } from "../ai/ai.service";
import { Express } from "express";

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,

    private readonly cloudinaryService: CloudinaryService,
    private readonly aiService: AiService
  ) {}

  /**
   * 📦 Lấy danh sách sản phẩm (tìm kiếm + phân trang)
   */
  async findAll(search?: string, page = 1, limit = 10) {
    const where = search ? { title: ILike(`%${search}%`) } : {};

    const [data, total] = await this.productRepo.findAndCount({
      where,
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: "DESC" },
      relations: ["category"],
    });

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  /**
   * 🔍 Lấy chi tiết sản phẩm
   */
  async findOne(id: number) {
    const product = await this.productRepo.findOne({
      where: { id },
      relations: ["category"],
    });

    if (!product) {
      throw new NotFoundException("Không tìm thấy sản phẩm");
    }
    return product;
  }

  /**
   * ➕ Tạo sản phẩm mới với multiple images
   */
  async create(dto: CreateProductDto, files?: Express.Multer.File[]) {
    let images: { url: string; public_id: string; format: string }[] = [];

    if (files && files.length > 0) {
      images = await Promise.all(
        files.map((file) =>
          this.cloudinaryService
            .uploadImage(file, "products")
            .then(
              (res) => res as { url: string; public_id: string; format: string }
            )
        )
      );
    }

    const newProduct = this.productRepo.create({
      ...dto,
      price: dto.price.toString(),
      discount: dto.discount?.toString(),
      thumbnail: images[0]?.url || "",
      images: images.length ? images : undefined,
    });

    return this.productRepo.save(newProduct);
  }

  async update(
    id: number,
    dto: UpdateProductDto,
    files?: Express.Multer.File[]
  ) {
    const product = await this.findOne(id);

    if (files && files.length > 0) {
      const uploadedImages = await Promise.all(
        files.map((file) =>
          this.cloudinaryService
            .uploadImage(file, "products")
            .then(
              (res) => res as { url: string; public_id: string; format: string }
            )
        )
      );
      product.images = uploadedImages;
      product.thumbnail = uploadedImages[0]?.url || product.thumbnail;
    }

    if (dto.price !== undefined) product.price = dto.price.toString();
    if (dto.discount !== undefined) product.discount = dto.discount.toString();

    Object.assign(product, dto);
    return this.productRepo.save(product);
  }
  a;

  /**
   * 🗑️ Xóa sản phẩm
   */
  async remove(id: number) {
    const product = await this.findOne(id);
    return this.productRepo.remove(product);
  }

  /**
   * 🤖 Gợi ý sản phẩm bằng AI
   */
  async getRecommendations(productId: number) {
    const product = await this.findOne(productId);
    return this.aiService.suggestSimilarProducts(product.title);
  }
}
