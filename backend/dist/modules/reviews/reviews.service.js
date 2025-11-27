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
exports.ReviewsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const review_entity_1 = require("./entities/review.entity");
const product_entity_1 = require("../products/entities/product.entity");
const user_entity_1 = require("../users/entities/user.entity");
let ReviewsService = class ReviewsService {
    constructor(reviewRepo, productRepo, userRepo) {
        this.reviewRepo = reviewRepo;
        this.productRepo = productRepo;
        this.userRepo = userRepo;
    }
    async findAllForProduct(productId) {
        return this.reviewRepo.find({
            where: { product: { id: productId } },
            relations: ["user"],
            order: { createdAt: "DESC" },
        });
    }
    async create(userId, dto) {
        const product = await this.productRepo.findOne({
            where: { id: dto.productId },
        });
        if (!product) {
            throw new common_1.NotFoundException("Không tìm thấy sản phẩm");
        }
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException("Không tìm thấy người dùng");
        }
        const existing = await this.reviewRepo.findOne({
            where: { user: { id: userId }, product: { id: dto.productId } },
        });
        if (existing) {
            throw new common_1.BadRequestException("Bạn đã đánh giá sản phẩm này rồi");
        }
        const review = this.reviewRepo.create({
            rating: dto.rating,
            comment: dto.comment,
            product,
            user,
        });
        return this.reviewRepo.save(review);
    }
    async delete(id, userId, role) {
        var _a;
        const review = await this.reviewRepo.findOne({
            where: { id },
            relations: ["user"],
        });
        if (!review) {
            throw new common_1.NotFoundException("Không tìm thấy đánh giá");
        }
        if (role !== "admin" && ((_a = review.user) === null || _a === void 0 ? void 0 : _a.id) !== userId) {
            throw new common_1.BadRequestException("Không thể xóa đánh giá của người khác");
        }
        await this.reviewRepo.remove(review);
        return { message: "Đã xóa đánh giá" };
    }
};
exports.ReviewsService = ReviewsService;
exports.ReviewsService = ReviewsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(review_entity_1.Review)),
    __param(1, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __param(2, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], ReviewsService);
//# sourceMappingURL=reviews.service.js.map