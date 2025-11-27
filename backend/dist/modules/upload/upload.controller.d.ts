import { CloudinaryService } from "../../common/services/cloudinary.service";
import { UploadDto } from "./dto/upload.dto";
export declare class UploadController {
    private readonly cloudinaryService;
    constructor(cloudinaryService: CloudinaryService);
    uploadSingle(file: Express.Multer.File, dto: UploadDto): Promise<{
        url: string;
        public_id: string;
        format: string;
    }>;
    uploadMultiple(files: Express.Multer.File[], dto: UploadDto): Promise<{
        url: string;
        public_id: string;
        format: string;
    }[]>;
    deleteFile(publicId: string): Promise<{
        message: string;
        result: any;
    }>;
}
