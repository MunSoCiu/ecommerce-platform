import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe, Logger } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import cookieParser from "cookie-parser";
import { ConfigService } from "@nestjs/config";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter";
import { TransformInterceptor } from "./common/interceptors/transform.interceptor";
import { LoggingInterceptor } from "./common/interceptors/logging.interceptor";
import { v2 as cloudinary } from "cloudinary";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });

  const configService = app.get(ConfigService);
  const logger = new Logger("Bootstrap");
  const port = configService.get<number>("PORT") || 5000;

  /** ---------------------------------------------------
   *  🌍 GLOBAL PREFIX
   * ----------------------------------------------------*/
  app.setGlobalPrefix("api/v1");

  /** ---------------------------------------------------
   *  🔓 CORS — Cho Docker + Local Dev
   * ----------------------------------------------------*/
  app.enableCors({
    origin: true, // Cho tất cả (proxy Docker, frontend domain)
    credentials: true,
  });

  /** ---------------------------------------------------
   *  🍪 Cookie Parser
   * ----------------------------------------------------*/
  app.use(cookieParser());

  /** ---------------------------------------------------
   *  🚨 Global Pipes / Filters / Interceptors
   * ----------------------------------------------------*/
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    })
  );

  app.useGlobalFilters(new HttpExceptionFilter());

  app.useGlobalInterceptors(
    new TransformInterceptor(),
    new LoggingInterceptor()
  );

  /** ---------------------------------------------------
   *  ☁️ CLOUDINARY CONFIG
   * ----------------------------------------------------*/
  cloudinary.config({
    cloud_name: configService.get("CLOUDINARY_CLOUD_NAME"),
    api_key: configService.get("CLOUDINARY_API_KEY"),
    api_secret: configService.get("CLOUDINARY_API_SECRET"),
    secure: true,
  });

  /** ---------------------------------------------------
   *  📘 SWAGGER
   * ----------------------------------------------------*/
  const swaggerConfig = new DocumentBuilder()
    .setTitle("E-commerce Platform API")
    .setDescription("Enterprise-grade backend for ecommerce-platform 🛒")
    .setVersion("1.0")
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup("api/docs", app, document);

  /** ---------------------------------------------------
   *  🚀 START SERVER (Docker require 0.0.0.0)
   * ----------------------------------------------------*/
  await app.listen(port, "0.0.0.0");

  logger.log(`🚀 Server is running at http://localhost:${port}`);
  logger.log(`📘 Swagger: http://localhost:${port}/api/docs`);
  logger.log(`🐳 Docker mode: ${process.env.NODE_ENV}`);
}

bootstrap();
