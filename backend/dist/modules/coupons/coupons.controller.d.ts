import { CouponsService } from "./coupons.service";
export declare class CouponsController {
    private readonly couponsService;
    constructor(couponsService: CouponsService);
    getAll(): Promise<import("./entities/coupon.entity").Coupon[]>;
    validate(code: string): Promise<import("./entities/coupon.entity").Coupon>;
    create(body: {
        code: string;
        discountPercent: number;
        expiresAt: Date;
    }): Promise<import("./entities/coupon.entity").Coupon>;
    deactivate(id: number): Promise<import("./entities/coupon.entity").Coupon>;
}
