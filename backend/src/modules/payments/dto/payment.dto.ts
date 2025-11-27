import { IsNotEmpty, IsNumber } from "class-validator";

export class PaymentDto {
  @IsNumber()
  orderId!: number;

  @IsNotEmpty()
  amount!: number;
}
