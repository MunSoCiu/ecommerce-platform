export declare class CloudinaryService {
    private readonly logger;
    constructor();
    uploadImage(file: Express.Multer.File, folder: string): Promise<{
        url: string;
        public_id: string;
        format: string;
    }>;
    uploadMultiple(files: Express.Multer.File[], folder: string): Promise<{
        url: string;
        public_id: string;
        format: string;
    }[]>;
    deleteImage(publicId: string): Promise<{
        message: string;
        result: any;
    }>;
    deleteMultiple(publicIds: string[]): Promise<{
        message: string;
        result: any;
    }>;
    getResizedUrl(url: string, width?: number, height?: number): string;
    getOptimizedUrl(url: string): string;
}
