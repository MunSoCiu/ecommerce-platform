import { AiService } from "./ai.service";
import { AiPromptDto } from "./dto/ai-prompt.dto";
export declare class AiController {
    private readonly aiService;
    constructor(aiService: AiService);
    suggestSimilar(product: string): Promise<any>;
    generateDescription(name: string, category: string): Promise<any>;
    chat(dto: AiPromptDto): Promise<any>;
}
