import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Category } from "./entities/category.entity";
import { Product } from "../products/entities/product.entity";

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category) private categoryRepo: Repository<Category>,
    @InjectRepository(Product) private productRepo: Repository<Product>
  ) {}

  async findAll(): Promise<Category[]> {
    return this.categoryRepo.find({ relations: ["products"] });
  }

  async findOne(id: number): Promise<Category> {
    const category = await this.categoryRepo.findOne({
      where: { id },
      relations: ["products"],
    });
    if (!category) throw new NotFoundException("Không tìm thấy danh mục");
    return category;
  }

  async create(data: Partial<Category>): Promise<Category> {
    const exists = await this.categoryRepo.findOne({
      where: { name: data.name },
    });
    if (exists) throw new BadRequestException("Danh mục đã tồn tại");

    const category = this.categoryRepo.create(data);
    return this.categoryRepo.save(category);
  }

  async update(id: number, data: Partial<Category>): Promise<Category> {
    const category = await this.findOne(id);
    Object.assign(category, data);
    return this.categoryRepo.save(category);
  }

  async remove(id: number): Promise<void> {
    const category = await this.findOne(id);
    await this.categoryRepo.remove(category);
  }

  async getProductsByCategory(id: number): Promise<Product[]> {
    const category = await this.findOne(id);
    return category.products || [];
  }
}
