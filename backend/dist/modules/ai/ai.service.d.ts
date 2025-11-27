import { Repository } from "typeorm";
import { Product } from "../products/entities/product.entity";
import { ConfigService } from "@nestjs/config";
export declare class AiService {
    private configService;
    private productRepo;
    private openai;
    private readonly logger;
    constructor(configService: ConfigService, productRepo: Repository<Product>);
    suggestSimilarProducts(productName: string): Promise<any>;
    generateProductDescription(productName: string, category: string): Promise<any>;
    chatbotAnswer(prompt: string): Promise<any>;
    private askChatGPT;
}
