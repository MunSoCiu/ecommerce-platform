import { ConfigService } from "@nestjs/config";
export declare class UploadService {
    private configService;
    constructor(configService: ConfigService);
}
export declare class CloudinaryService {
    uploadImage(file: Express.Multer.File, folder: string): Promise<unknown>;
    deleteImage(publicId: string): Promise<{
        message: string;
    }>;
}
