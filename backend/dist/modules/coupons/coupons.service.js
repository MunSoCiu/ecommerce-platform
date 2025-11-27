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
exports.CouponsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const coupon_entity_1 = require("./entities/coupon.entity");
let CouponsService = class CouponsService {
    constructor(couponRepo) {
        this.couponRepo = couponRepo;
    }
    async findAll() {
        return this.couponRepo.find();
    }
    async create(code, discountPercent, expiresAt) {
        const exists = await this.couponRepo.findOne({ where: { code } });
        if (exists)
            throw new common_1.BadRequestException("Mã giảm giá đã tồn tại");
        const coupon = this.couponRepo.create({ code, discountPercent, expiresAt });
        return this.couponRepo.save(coupon);
    }
    async validateCoupon(code) {
        const coupon = await this.couponRepo.findOne({
            where: { code, isActive: true, expiresAt: (0, typeorm_2.MoreThan)(new Date()) },
        });
        if (!coupon)
            throw new common_1.NotFoundException("Mã giảm giá không hợp lệ hoặc đã hết hạn");
        return coupon;
    }
    async deactivate(id) {
        const coupon = await this.couponRepo.findOne({ where: { id } });
        if (!coupon)
            throw new common_1.NotFoundException("Không tìm thấy mã giảm giá");
        coupon.isActive = false;
        return this.couponRepo.save(coupon);
    }
};
exports.CouponsService = CouponsService;
exports.CouponsService = CouponsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(coupon_entity_1.Coupon)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], CouponsService);
//# sourceMappingURL=coupons.service.js.map