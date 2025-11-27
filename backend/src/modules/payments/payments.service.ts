import { Injectable, BadRequestException, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import axios from "axios";
import * as crypto from "crypto";
import { Order } from "../orders/entities/order.entity";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);

  constructor(
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    private configService: ConfigService
  ) {}

  async createMomoPayment(order: Order) {
    const partnerCode = this.configService.get("MOMO_PARTNER_CODE");
    const accessKey = this.configService.get("MOMO_ACCESS_KEY");
    const secretKey = this.configService.get("MOMO_SECRET_KEY");
    const endpoint = this.configService.get("MOMO_ENDPOINT");
    const redirectUrl = `${this.configService.get(
      "BASE_URL"
    )}/api/v1/payments/momo/callback`;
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
      const res = await axios.post(endpoint, payload, {
        headers: { "Content-Type": "application/json" },
      });

      if (res.data && res.data.resultCode === 0) {
        await this.orderRepo.update(order.id, { paymentId: orderId });
        return { payUrl: res.data.payUrl, orderId };
      }

      throw new BadRequestException("Không tạo được thanh toán Momo");
    } catch (error) {
      this.logger.error("Lỗi khi tạo thanh toán Momo", error);
      throw new BadRequestException("Lỗi khi tạo thanh toán Momo");
    }
  }

  async handleMomoCallback(query: any) {
    const secretKey = this.configService.get("MOMO_SECRET_KEY");
    const signatureCheck = query.signature;
    const rawSignature = `accessKey=${query.accessKey}&amount=${query.amount}&extraData=${query.extraData}&message=${query.message}&orderId=${query.orderId}&orderInfo=${query.orderInfo}&orderType=${query.orderType}&partnerCode=${query.partnerCode}&payType=${query.payType}&requestId=${query.requestId}&responseTime=${query.responseTime}&resultCode=${query.resultCode}&transId=${query.transId}`;
    const hash = crypto
      .createHmac("sha256", secretKey)
      .update(rawSignature)
      .digest("hex");

    if (hash !== signatureCheck) {
      throw new BadRequestException("Chữ ký không hợp lệ từ Momo");
    }

    if (query.resultCode == 0) {
      const order = await this.orderRepo.findOne({
        where: { paymentId: query.orderId },
      });
      if (!order) throw new BadRequestException("Không tìm thấy đơn hàng");
      order.status = "paid";
      await this.orderRepo.save(order);
      return { message: "Thanh toán thành công", orderId: order.id };
    } else {
      return { message: "Thanh toán thất bại", resultCode: query.resultCode };
    }
  }
}
