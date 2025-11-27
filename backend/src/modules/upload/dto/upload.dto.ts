import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";

export class UploadDto {
  @ApiProperty({ required: false, example: "products" })
  @IsOptional()
  @IsString()
  folder?: string;
}
