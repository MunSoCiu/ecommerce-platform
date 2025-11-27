import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, MoreThan } from "typeorm";
import { Coupon } from "./entities/coupon.entity";

@Injectable()
export class CouponsService {
  constructor(
    @InjectRepository(Coupon) private couponRepo: Repository<Coupon>
  ) {}

  async findAll() {
    return this.couponRepo.find();
  }

  async create(code: string, discountPercent: number, expiresAt: Date) {
    const exists = await this.couponRepo.findOne({ where: { code } });
    if (exists) throw new BadRequestException("Mã giảm giá đã tồn tại");

    const coupon = this.couponRepo.create({ code, discountPercent, expiresAt });
    return this.couponRepo.save(coupon);
  }

  async validateCoupon(code: string) {
    const coupon = await this.couponRepo.findOne({
      where: { code, isActive: true, expiresAt: MoreThan(new Date()) },
    });
    if (!coupon)
      throw new NotFoundException("Mã giảm giá không hợp lệ hoặc đã hết hạn");
    return coupon;
  }

  async deactivate(id: number) {
    const coupon = await this.couponRepo.findOne({ where: { id } });
    if (!coupon) throw new NotFoundException("Không tìm thấy mã giảm giá");
    coupon.isActive = false;
    return this.couponRepo.save(coupon);
  }
}
