import { Repository } from "typeorm";
import { Product } from "./entities/product.entity";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import { CloudinaryService } from "../upload/upload.service";
import { AiService } from "../ai/ai.service";
export declare class ProductsService {
    private readonly productRepo;
    private readonly cloudinaryService;
    private readonly aiService;
    constructor(productRepo: Repository<Product>, cloudinaryService: CloudinaryService, aiService: AiService);
    findAll(search?: string, page?: number, limit?: number): Promise<{
        data: Product[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: number): Promise<Product>;
    create(dto: CreateProductDto, files?: Express.Multer.File[]): Promise<Product>;
    update(id: number, dto: UpdateProductDto, files?: Express.Multer.File[]): Promise<Product>;
    a: any;
    remove(id: number): Promise<Product>;
    getRecommendations(productId: number): Promise<any>;
}
