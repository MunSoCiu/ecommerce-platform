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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const platform_express_1 = require("@nestjs/platform-express");
const cloudinary_service_1 = require("../../common/services/cloudinary.service");
const public_decorator_1 = require("../../common/decorators/public.decorator");
const upload_dto_1 = require("./dto/upload.dto");
let UploadController = class UploadController {
    constructor(cloudinaryService) {
        this.cloudinaryService = cloudinaryService;
    }
    async uploadSingle(file, dto) {
        if (!file) {
            throw new Error("Không có file để upload");
        }
        return this.cloudinaryService.uploadImage(file, dto.folder || "general");
    }
    async uploadMultiple(files, dto) {
        if (!files || files.length === 0) {
            throw new Error("Không có file nào để upload");
        }
        return this.cloudinaryService.uploadMultiple(files, dto.folder || "general");
    }
    async deleteFile(publicId) {
        if (!publicId) {
            throw new Error("Thiếu publicId để xóa ảnh");
        }
        return this.cloudinaryService.deleteImage(publicId);
    }
};
exports.UploadController = UploadController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)("single"),
    (0, swagger_1.ApiConsumes)("multipart/form-data"),
    (0, swagger_1.ApiBody)({
        description: "Upload 1 file hình ảnh lên Cloudinary",
        schema: {
            type: "object",
            properties: {
                folder: { type: "string", example: "products" },
                file: { type: "string", format: "binary" },
            },
        },
    }),
    (0, swagger_1.ApiOperation)({ summary: "Upload 1 ảnh lên Cloudinary" }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)("file")),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, upload_dto_1.UploadDto]),
    __metadata("design:returntype", Promise)
], UploadController.prototype, "uploadSingle", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)("multiple"),
    (0, swagger_1.ApiConsumes)("multipart/form-data"),
    (0, swagger_1.ApiBody)({
        description: "Upload nhiều file hình ảnh lên Cloudinary",
        schema: {
            type: "object",
            properties: {
                folder: { type: "string", example: "products" },
                files: {
                    type: "array",
                    items: { type: "string", format: "binary" },
                },
            },
        },
    }),
    (0, swagger_1.ApiOperation)({ summary: "Upload nhiều ảnh lên Cloudinary" }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)("files")),
    __param(0, (0, common_1.UploadedFiles)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, upload_dto_1.UploadDto]),
    __metadata("design:returntype", Promise)
], UploadController.prototype, "uploadMultiple", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Delete)(),
    (0, swagger_1.ApiOperation)({ summary: "Xóa ảnh khỏi Cloudinary bằng publicId" }),
    __param(0, (0, common_1.Body)("publicId")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UploadController.prototype, "deleteFile", null);
exports.UploadController = UploadController = __decorate([
    (0, swagger_1.ApiTags)("Upload"),
    (0, common_1.Controller)("upload"),
    __metadata("design:paramtypes", [cloudinary_service_1.CloudinaryService])
], UploadController);
//# sourceMappingURL=upload.controller.js.map