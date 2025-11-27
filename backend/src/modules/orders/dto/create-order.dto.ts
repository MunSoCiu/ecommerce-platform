import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateOrderDto {
  @IsNotEmpty()
  shippingAddress!: string;

  @IsOptional()
  @IsString()
  paymentMethod?: string;
}
