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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("./entities/order.entity");
const order_item_entity_1 = require("./entities/order-item.entity");
const cart_item_entity_1 = require("../cart/entities/cart-item.entity");
const product_entity_1 = require("../products/entities/product.entity");
const user_entity_1 = require("../users/entities/user.entity");
const payments_service_1 = require("../payments/payments.service");
let OrdersService = class OrdersService {
    constructor(orderRepo, orderItemRepo, cartRepo, productRepo, userRepo, paymentsService) {
        this.orderRepo = orderRepo;
        this.orderItemRepo = orderItemRepo;
        this.cartRepo = cartRepo;
        this.productRepo = productRepo;
        this.userRepo = userRepo;
        this.paymentsService = paymentsService;
    }
    async findAll(role, userId) {
        if (role === "admin") {
            return this.orderRepo.find({
                relations: ["user", "items", "items.product"],
            });
        }
        return this.orderRepo.find({
            where: { user: { id: userId } },
            relations: ["items", "items.product"],
        });
    }
    async findOne(id, userId, role) {
        var _a;
        const order = await this.orderRepo.findOne({
            where: { id },
            relations: ["user", "items", "items.product"],
        });
        if (!order)
            throw new common_1.NotFoundException("Không tìm thấy đơn hàng");
        if (role !== "admin" && ((_a = order.user) === null || _a === void 0 ? void 0 : _a.id) !== userId) {
            throw new common_1.BadRequestException("Không được phép truy cập");
        }
        return order;
    }
    async createOrder(userId, dto) {
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!user)
            throw new common_1.NotFoundException("Không tìm thấy người dùng");
        const cartItems = await this.cartRepo.find({
            where: { userid: { id: userId } },
            relations: ["product"],
        });
        if (cartItems.length === 0) {
            throw new common_1.BadRequestException("Giỏ hàng trống");
        }
        let totalAmount = 0;
        for (const item of cartItems) {
            if (item.quantity > item.product.stock) {
                throw new common_1.BadRequestException(`Sản phẩm ${item.product.title} vượt quá tồn kho`);
            }
            totalAmount += Number(item.product.price) * item.quantity;
        }
        const order = this.orderRepo.create({
            user,
            totalAmount,
            shippingAddress: dto.shippingAddress,
            paymentMethod: dto.paymentMethod || "MOMO",
            status: "pending",
        });
        const savedOrder = await this.orderRepo.save(order);
        const orderItems = cartItems.map((cart) => this.orderItemRepo.create({
            order: savedOrder,
            product: cart.product,
            quantity: cart.quantity,
            price: cart.product.price,
        }));
        await this.orderItemRepo.save(orderItems);
        for (const item of cartItems) {
            item.product.stock -= item.quantity;
            await this.productRepo.save(item.product);
        }
        await this.cartRepo.remove(cartItems);
        const payment = await this.paymentsService.createMomoPayment(savedOrder);
        return { order: savedOrder, paymentUrl: payment.payUrl };
    }
    async updateStatus(orderId, status) {
        const order = await this.orderRepo.findOne({ where: { id: orderId } });
        if (!order)
            throw new common_1.NotFoundException("Không tìm thấy đơn hàng");
        order.status = status;
        return this.orderRepo.save(order);
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(1, (0, typeorm_1.InjectRepository)(order_item_entity_1.OrderItem)),
    __param(2, (0, typeorm_1.InjectRepository)(cart_item_entity_1.CartItem)),
    __param(3, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __param(4, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        payments_service_1.PaymentsService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map