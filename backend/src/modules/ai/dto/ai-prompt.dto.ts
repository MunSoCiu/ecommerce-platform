import { IsString, IsNotEmpty } from "class-validator";

export class AiPromptDto {
  @IsString()
  @IsNotEmpty()
  prompt!: string;
}
