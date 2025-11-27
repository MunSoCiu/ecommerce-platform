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
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const cart_item_entity_1 = require("./entities/cart-item.entity");
const product_entity_1 = require("../products/entities/product.entity");
const user_entity_1 = require("../users/entities/user.entity");
let CartService = class CartService {
    constructor(cartRepo, productRepo, userRepo) {
        this.cartRepo = cartRepo;
        this.productRepo = productRepo;
        this.userRepo = userRepo;
    }
    async getCart(userId) {
        const items = await this.cartRepo.find({
            where: { userid: { id: userId } },
            relations: ["product"],
        });
        const total = items.reduce((sum, i) => sum + Number(i.product.price) * i.quantity, 0);
        return { items, total };
    }
    async addToCart(userId, dto) {
        const user = await this.userRepo.findOne({ where: { id: userId } });
        const product = await this.productRepo.findOne({
            where: { id: dto.productId },
        });
        if (!user || !product)
            throw new common_1.NotFoundException("Không tìm thấy người dùng hoặc sản phẩm");
        if (dto.quantity > product.stock)
            throw new common_1.BadRequestException("Số lượng vượt quá tồn kho");
        let cartItem = await this.cartRepo.findOne({
            where: { userid: { id: userId }, product: { id: product.id } },
            relations: ["product", "user"],
        });
        if (cartItem) {
            cartItem.quantity += dto.quantity;
            if (cartItem.quantity > product.stock)
                throw new common_1.BadRequestException("Vượt quá số lượng hàng tồn");
        }
        else {
            cartItem = this.cartRepo.create({
                userid: user,
                product,
                quantity: dto.quantity,
            });
        }
        return this.cartRepo.save(cartItem);
    }
    async updateQuantity(userId, productId, quantity) {
        const item = await this.cartRepo.findOne({
            where: { userid: { id: userId }, product: { id: productId } },
            relations: ["product"],
        });
        if (!item)
            throw new common_1.NotFoundException("Sản phẩm không có trong giỏ hàng");
        if (quantity <= 0) {
            await this.cartRepo.remove(item);
            return { message: "Đã xóa sản phẩm khỏi giỏ hàng" };
        }
        if (quantity > item.product.stock) {
            throw new common_1.BadRequestException("Vượt quá số lượng tồn kho");
        }
        item.quantity = quantity;
        return this.cartRepo.save(item);
    }
    async removeFromCart(userId, productId) {
        const item = await this.cartRepo.findOne({
            where: { userid: { id: userId }, product: { id: productId } },
        });
        if (!item)
            throw new common_1.NotFoundException("Không tìm thấy sản phẩm trong giỏ hàng");
        await this.cartRepo.remove(item);
        return { message: "Đã xóa sản phẩm khỏi giỏ hàng" };
    }
    async clearCart(userId) {
        const items = await this.cartRepo.find({
            where: { userid: { id: userId } },
        });
        await this.cartRepo.remove(items);
        return { message: "Đã xóa toàn bộ giỏ hàng" };
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(cart_item_entity_1.CartItem)),
    __param(1, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __param(2, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], CartService);
//# sourceMappingURL=cart.service.js.map