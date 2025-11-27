import { Repository } from "typeorm";
import { Coupon } from "./entities/coupon.entity";
export declare class CouponsService {
    private couponRepo;
    constructor(couponRepo: Repository<Coupon>);
    findAll(): Promise<Coupon[]>;
    create(code: string, discountPercent: number, expiresAt: Date): Promise<Coupon>;
    validateCoupon(code: string): Promise<Coupon>;
    deactivate(id: number): Promise<Coupon>;
}
