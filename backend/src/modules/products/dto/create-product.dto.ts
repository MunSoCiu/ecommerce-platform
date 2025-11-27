import { IsOptional, IsString, IsNumber } from "class-validator";

export class CreateProductDto {
  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  thumbnail?: string;

  @IsNumber()
  price!: number;

  @IsOptional()
  @IsNumber()
  discount?: number;

  @IsNumber()
  stock!: number;

  @IsOptional()
  category_id?: number;
}
