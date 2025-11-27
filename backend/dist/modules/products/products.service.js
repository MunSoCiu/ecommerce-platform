"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_entity_1 = require("./entities/product.entity");
const upload_service_1 = require("../upload/upload.service");
const ai_service_1 = require("../ai/ai.service");
let ProductsService = class ProductsService {
    constructor(productRepo, cloudinaryService, aiService) {
        this.productRepo = productRepo;
        this.cloudinaryService = cloudinaryService;
        this.aiService = aiService;
    }
    async findAll(search, page = 1, limit = 10) {
        const where = search ? { title: (0, typeorm_2.ILike)(`%${search}%`) } : {};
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
    async findOne(id) {
        const product = await this.productRepo.findOne({
            where: { id },
            relations: ["category"],
        });
        if (!product) {
            throw new common_1.NotFoundException("Không tìm thấy sản phẩm");
        }
        return product;
    }
    async create(dto, files) {
        var _a, _b;
        let images = [];
        if (files && files.length > 0) {
            images = await Promise.all(files.map((file) => this.cloudinaryService
                .uploadImage(file, "products")
                .then((res) => res)));
        }
        const newProduct = this.productRepo.create({
            ...dto,
            price: dto.price.toString(),
            discount: (_a = dto.discount) === null || _a === void 0 ? void 0 : _a.toString(),
            thumbnail: ((_b = images[0]) === null || _b === void 0 ? void 0 : _b.url) || "",
            images: images.length ? images : undefined,
        });
        return this.productRepo.save(newProduct);
    }
    async update(id, dto, files) {
        var _a;
        const product = await this.findOne(id);
        if (files && files.length > 0) {
            const uploadedImages = await Promise.all(files.map((file) => this.cloudinaryService
                .uploadImage(file, "products")
                .then((res) => res)));
            product.images = uploadedImages;
            product.thumbnail = ((_a = uploadedImages[0]) === null || _a === void 0 ? void 0 : _a.url) || product.thumbnail;
        }
        if (dto.price !== undefined)
            product.price = dto.price.toString();
        if (dto.discount !== undefined)
            product.discount = dto.discount.toString();
        Object.assign(product, dto);
        return this.productRepo.save(product);
    }
    async remove(id) {
        const product = await this.findOne(id);
        return this.productRepo.remove(product);
    }
    async getRecommendations(productId) {
        const product = await this.findOne(productId);
        return this.aiService.suggestSimilarProducts(product.title);
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        upload_service_1.CloudinaryService,
        ai_service_1.AiService])
], ProductsService);
//# sourceMappingURL=products.service.js.map