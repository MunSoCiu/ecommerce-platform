"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var AiService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_entity_1 = require("../products/entities/product.entity");
const config_1 = require("@nestjs/config");
const openai_1 = __importDefault(require("openai"));
let AiService = AiService_1 = class AiService {
    constructor(configService, productRepo) {
        this.configService = configService;
        this.productRepo = productRepo;
        this.logger = new common_1.Logger(AiService_1.name);
        this.openai = new openai_1.default({
            apiKey: this.configService.get("OPENAI_API_KEY"),
        });
    }
    async suggestSimilarProducts(productName) {
        const products = await this.productRepo.find({
            where: { title: (0, typeorm_2.ILike)(`%${productName.split(" ")[0]}%`) },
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
    async generateProductDescription(productName, category) {
        const prompt = `
      Viết đoạn mô tả sản phẩm ngắn gọn, hấp dẫn, thân thiện SEO cho sản phẩm "${productName}" thuộc danh mục "${category}".
      Ngôn ngữ: tiếng Việt, không dấu, văn phong hiện đại.
    `;
        const res = await this.askChatGPT(prompt);
        return res;
    }
    async chatbotAnswer(prompt) {
        const res = await this.askChatGPT(`Ban la tro ly ban hang cua mot cua hang online. Hay tra loi mot cach tu nhien: ${prompt}`);
        return res;
    }
    async askChatGPT(prompt) {
        try {
            const completion = await this.openai.chat.completions.create({
                model: "gpt-4o-mini",
                messages: [{ role: "user", content: prompt }],
                temperature: 0.8,
            });
            return completion.choices[0].message.content;
        }
        catch (err) {
            this.logger.error("Lỗi khi kết nối ChatGPT API", err);
            throw new common_1.BadRequestException("Không thể kết nối ChatGPT API");
        }
    }
};
exports.AiService = AiService;
exports.AiService = AiService = AiService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __metadata("design:paramtypes", [config_1.ConfigService,
        typeorm_2.Repository])
], AiService);
//# sourceMappingURL=ai.service.js.map