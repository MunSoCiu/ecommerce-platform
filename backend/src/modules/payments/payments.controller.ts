import { Controller, Post, Body, Get, Query } from "@nestjs/common";
import { ApiTags, ApiExcludeEndpoint } from "@nestjs/swagger";
import { PaymentsService } from "./payments.service";
import { PaymentDto } from "./dto/payment.dto";

@ApiTags("Payments")
@Controller("payments")
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  // (Admin or system) tạo link thanh toán Momo
  @Post("momo")
  async createPayment(@Body() dto: PaymentDto) {
    const fakeOrder = { id: dto.orderId, totalAmount: dto.amount } as any;
    return this.paymentsService.createMomoPayment(fakeOrder);
  }

  // Callback từ Momo sau khi người dùng thanh toán
  @ApiExcludeEndpoint()
  @Get("momo/callback")
  async momoCallback(@Query() query: any) {
    return this.paymentsService.handleMomoCallback(query);
  }
}
