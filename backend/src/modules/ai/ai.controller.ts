import { Controller, Get, Post, Query, Body } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { AiService } from "./ai.service";
import { AiPromptDto } from "./dto/ai-prompt.dto";
import { Public } from "../../common/decorators/public.decorator";

@ApiTags("AI")
@Controller("ai")
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Public()
  @Get("suggest")
  async suggestSimilar(@Query("product") product: string) {
    return this.aiService.suggestSimilarProducts(product);
  }

  @Public()
  @Get("description")
  async generateDescription(
    @Query("name") name: string,
    @Query("category") category: string
  ) {
    return this.aiService.generateProductDescription(name, category);
  }

  @Public()
  @Post("chat")
  async chat(@Body() dto: AiPromptDto) {
    return this.aiService.chatbotAnswer(dto.prompt);
  }
}
