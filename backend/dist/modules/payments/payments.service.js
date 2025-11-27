"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var PaymentsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const axios_1 = __importDefault(require("axios"));
const crypto = __importStar(require("crypto"));
const order_entity_1 = require("../orders/entities/order.entity");
const config_1 = require("@nestjs/config");
let PaymentsService = PaymentsService_1 = class PaymentsService {
    constructor(orderRepo, configService) {
        this.orderRepo = orderRepo;
        this.configService = configService;
        this.logger = new common_1.Logger(PaymentsService_1.name);
    }
    async createMomoPayment(order) {
        const partnerCode = this.configService.get("MOMO_PARTNER_CODE");
        const accessKey = this.configService.get("MOMO_ACCESS_KEY");
        const secretKey = this.configService.get("MOMO_SECRET_KEY");
        const endpoint = this.configService.get("MOMO_ENDPOINT");
        const redirectUrl = `${this.configService.get("BASE_URL")}/api/v1/payments/momo/callback`;
        const ipnUrl = redirectUrl;
        const requestId = `${partnerCode}${Date.now()}`;
        const orderId = `ORDER_${order.id}_${Date.now()}`;
        const amount = order.totalAmount.toString();
        const orderInfo = `Thanh toan don hang #${order.id}`;
        const requestType = "captureWallet";
        const rawSignature = `accessKey=${accessKey}&amount=${amount}&extraData=&ipnUrl=${ipnUrl}&orderId=${orderId}&orderInfo=${orderInfo}&partnerCode=${partnerCode}&redirectUrl=${redirectUrl}&requestId=${requestId}&requestType=${requestType}`;
        const signature = crypto
            .createHmac("sha256", secretKey)
            .update(rawSignature)
            .digest("hex");
        const payload = {
            partnerCode,
            accessKey,
            requestId,
            amount,
            orderId,
            orderInfo,
            redirectUrl,
            ipnUrl,
            requestType,
            extraData: "",
            signature,
            lang: "vi",
        };
        try {
            const res = await axios_1.default.post(endpoint, payload, {
                headers: { "Content-Type": "application/json" },
            });
            if (res.data && res.data.resultCode === 0) {
                await this.orderRepo.update(order.id, { paymentId: orderId });
                return { payUrl: res.data.payUrl, orderId };
            }
            throw new common_1.BadRequestException("Không tạo được thanh toán Momo");
        }
        catch (error) {
            this.logger.error("Lỗi khi tạo thanh toán Momo", error);
            throw new common_1.BadRequestException("Lỗi khi tạo thanh toán Momo");
        }
    }
    async handleMomoCallback(query) {
        const secretKey = this.configService.get("MOMO_SECRET_KEY");
        const signatureCheck = query.signature;
        const rawSignature = `accessKey=${query.accessKey}&amount=${query.amount}&extraData=${query.extraData}&message=${query.message}&orderId=${query.orderId}&orderInfo=${query.orderInfo}&orderType=${query.orderType}&partnerCode=${query.partnerCode}&payType=${query.payType}&requestId=${query.requestId}&responseTime=${query.responseTime}&resultCode=${query.resultCode}&transId=${query.transId}`;
        const hash = crypto
            .createHmac("sha256", secretKey)
            .update(rawSignature)
            .digest("hex");
        if (hash !== signatureCheck) {
            throw new common_1.BadRequestException("Chữ ký không hợp lệ từ Momo");
        }
        if (query.resultCode == 0) {
            const order = await this.orderRepo.findOne({
                where: { paymentId: query.orderId },
            });
            if (!order)
                throw new common_1.BadRequestException("Không tìm thấy đơn hàng");
            order.status = "paid";
            await this.orderRepo.save(order);
            return { message: "Thanh toán thành công", orderId: order.id };
        }
        else {
            return { message: "Thanh toán thất bại", resultCode: query.resultCode };
        }
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = PaymentsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        config_1.ConfigService])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map