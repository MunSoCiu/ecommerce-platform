import { CategoriesService } from "./categories.service";
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    findAll(): Promise<import("./entities/category.entity").Category[]>;
    findOne(id: number): Promise<import("./entities/category.entity").Category>;
    getProductsByCategory(id: number): Promise<import("../products/entities/product.entity").Product[]>;
    create(body: {
        name: string;
        description?: string;
    }): Promise<import("./entities/category.entity").Category>;
}
