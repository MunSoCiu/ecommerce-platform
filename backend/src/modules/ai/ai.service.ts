import { Injectable, BadRequestException, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, ILike } from "typeorm";
import { Product } from "../products/entities/product.entity";
import { ConfigService } from "@nestjs/config";
import OpenAI from "openai";

@Injectable()
export class AiService {
  private openai: OpenAI;
  private readonly logger = new Logger(AiService.name);

  constructor(
    private configService: ConfigService,
    @InjectRepository(Product) private productRepo: Repository<Product>
  ) {
    this.openai = new OpenAI({
      apiKey: this.configService.get("OPENAI_API_KEY"),
    });
  }

  /**
   * 💡 Gợi ý sản phẩm tương tự dựa vào tên sản phẩm
   */
  async suggestSimilarProducts(productName: string) {
    const products = await this.productRepo.find({
      where: { title: ILike(`%${productName.split(" ")[0]}%`) },
      take: 10,
    });

    if (products.length === 0) {
      return [{ message: "Không tìm thấy sản phẩm tương tự" }];
    }

    const names = products.map((p) => p.title).join(", ");
    const prompt = `Dựa trên các sản phẩm sau: ${names}, hãy chọn ra những sản phẩm giống "${productName}" nhất và trả lời dưới dạng danh sách JSON gồm name, reason.`;

    const res = await this.askChatGPT(prompt);
    return res;
  }

  /**
   * ✍️ Sinh mô tả sản phẩm tự động (SEO + tiếng Việt)
   */
  async generateProductDescription(productName: string, category: string) {
    const prompt = `
      Viết đoạn mô tả sản phẩm ngắn gọn, hấp dẫn, thân thiện SEO cho sản phẩm "${productName}" thuộc danh mục "${category}".
      Ngôn ngữ: tiếng Việt, không dấu, văn phong hiện đại.
    `;
    const res = await this.askChatGPT(prompt);
    return res;
  }

  /**
   * 💬 Trả lời câu hỏi người dùng (Chatbot)
   */
  async chatbotAnswer(prompt: string) {
    const res = await this.askChatGPT(
      `Ban la tro ly ban hang cua mot cua hang online. Hay tra loi mot cach tu nhien: ${prompt}`
    );
    return res;
  }

  /**
   * 🧠 Gọi OpenAI Chat API
   */
  private async askChatGPT(prompt: string): Promise<any> {
    try {
      const completion = await this.openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.8,
      });

      return completion.choices[0].message.content;
    } catch (err) {
      this.logger.error("Lỗi khi kết nối ChatGPT API", err);
      throw new BadRequestException("Không thể kết nối ChatGPT API");
    }
  }
}
