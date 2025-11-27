import { ProductsService } from "./products.service";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(search?: string, page?: number, limit?: number): Promise<{
        data: import("./entities/product.entity").Product[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: number): Promise<import("./entities/product.entity").Product>;
    create(files: {
        files?: Express.Multer.File[];
    }, dto: CreateProductDto): Promise<import("./entities/product.entity").Product>;
    update(id: number, dto: UpdateProductDto, files: {
        files?: Express.Multer.File[];
    }): Promise<import("./entities/product.entity").Product>;
    remove(id: number): Promise<import("./entities/product.entity").Product>;
    getRecommendations(id: number): Promise<any>;
}
