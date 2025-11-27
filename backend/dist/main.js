"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const config_1 = require("@nestjs/config");
const http_exception_filter_1 = require("./common/filters/http-exception.filter");
const transform_interceptor_1 = require("./common/interceptors/transform.interceptor");
const logging_interceptor_1 = require("./common/interceptors/logging.interceptor");
const cloudinary_1 = require("cloudinary");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, { bufferLogs: true });
    const configService = app.get(config_1.ConfigService);
    const logger = new common_1.Logger("Bootstrap");
    const port = configService.get("PORT") || 5000;
    app.setGlobalPrefix("api/v1");
    app.enableCors({
        origin: true,
        credentials: true,
    });
    app.use((0, cookie_parser_1.default)());
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
    }));
    app.useGlobalFilters(new http_exception_filter_1.HttpExceptionFilter());
    app.useGlobalInterceptors(new transform_interceptor_1.TransformInterceptor(), new logging_interceptor_1.LoggingInterceptor());
    cloudinary_1.v2.config({
        cloud_name: configService.get("CLOUDINARY_CLOUD_NAME"),
        api_key: configService.get("CLOUDINARY_API_KEY"),
        api_secret: configService.get("CLOUDINARY_API_SECRET"),
        secure: true,
    });
    const swaggerConfig = new swagger_1.DocumentBuilder()
        .setTitle("E-commerce Platform API")
        .setDescription("Enterprise-grade backend for ecommerce-platform 🛒")
        .setVersion("1.0")
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, swaggerConfig);
    swagger_1.SwaggerModule.setup("api/docs", app, document);
    await app.listen(port, "0.0.0.0");
    logger.log(`🚀 Server is running at http://localhost:${port}`);
    logger.log(`📘 Swagger: http://localhost:${port}/api/docs`);
    logger.log(`🐳 Docker mode: ${process.env.NODE_ENV}`);
}
bootstrap();
//# sourceMappingURL=main.js.map