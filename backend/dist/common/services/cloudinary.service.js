"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var CloudinaryService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CloudinaryService = void 0;
const common_1 = require("@nestjs/common");
const cloudinary_1 = require("cloudinary");
const streamifier = __importStar(require("streamifier"));
let CloudinaryService = CloudinaryService_1 = class CloudinaryService {
    constructor() {
        this.logger = new common_1.Logger(CloudinaryService_1.name);
        cloudinary_1.v2.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET,
            secure: true,
        });
    }
    async uploadImage(file, folder) {
        if (!file || !file.buffer) {
            throw new Error("Không có file hoặc file rỗng để upload");
        }
        return new Promise((resolve, reject) => {
            const uploadStream = cloudinary_1.v2.uploader.upload_stream({ folder, resource_type: "image" }, (error, result) => {
                if (error) {
                    this.logger.error("Lỗi upload Cloudinary:", error.message);
                    return reject(error);
                }
                if (!result) {
                    return reject(new Error("Không nhận được phản hồi từ Cloudinary"));
                }
                resolve({
                    url: result.secure_url,
                    public_id: result.public_id,
                    format: result.format,
                });
            });
            streamifier.createReadStream(file.buffer).pipe(uploadStream);
        });
    }
    async uploadMultiple(files, folder) {
        if (!files || files.length === 0) {
            throw new Error("Không có file nào để upload");
        }
        const results = await Promise.all(files.map((file) => this.uploadImage(file, folder)));
        return results.map((r) => ({
            url: r.url,
            public_id: r.public_id,
            format: r.format,
        }));
    }
    async deleteImage(publicId) {
        if (!publicId)
            throw new Error("Thiếu publicId để xóa ảnh");
        try {
            const result = await cloudinary_1.v2.uploader.destroy(publicId);
            return { message: "Đã xóa ảnh", result };
        }
        catch (error) {
            this.logger.error("Lỗi khi xóa ảnh:", error.message);
            throw error;
        }
    }
    async deleteMultiple(publicIds) {
        if (!publicIds || publicIds.length === 0)
            throw new Error("Thiếu danh sách publicId để xóa");
        try {
            const result = await cloudinary_1.v2.api.delete_resources(publicIds);
            return { message: "Đã xóa nhiều ảnh", result };
        }
        catch (error) {
            this.logger.error("Lỗi khi xóa nhiều ảnh:", error.message);
            throw error;
        }
    }
    getResizedUrl(url, width = 400, height = 400) {
        if (!url.includes("/upload/"))
            return url;
        return url.replace("/upload/", `/upload/w_${width},h_${height},c_fill,q_auto,f_auto/`);
    }
    getOptimizedUrl(url) {
        if (!url.includes("/upload/"))
            return url;
        return url.replace("/upload/", "/upload/q_auto,f_auto/");
    }
};
exports.CloudinaryService = CloudinaryService;
exports.CloudinaryService = CloudinaryService = CloudinaryService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], CloudinaryService);
//# sourceMappingURL=cloudinary.service.js.map