import { IsNotEmpty, IsOptional, IsString, IsNumber } from "class-validator";

export class CreateNotificationDto {
  @IsOptional()
  @IsNumber()
  userId?: number;

  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsString()
  @IsNotEmpty()
  message!: string;

  @IsString()
  type!: string; // 'order' | 'promo' | 'system'
}
