import { Repository } from "typeorm";
import { Category } from "./entities/category.entity";
import { Product } from "../products/entities/product.entity";
export declare class CategoriesService {
    private categoryRepo;
    private productRepo;
    constructor(categoryRepo: Repository<Category>, productRepo: Repository<Product>);
    findAll(): Promise<Category[]>;
    findOne(id: number): Promise<Category>;
    create(data: Partial<Category>): Promise<Category>;
    update(id: number, data: Partial<Category>): Promise<Category>;
    remove(id: number): Promise<void>;
    getProductsByCategory(id: number): Promise<Product[]>;
}
