import { UsersService } from "./users.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { CloudinaryService } from "../../common/services/cloudinary.service";
export declare class UsersController {
    private readonly usersService;
    private readonly cloudinaryService;
    constructor(usersService: UsersService, cloudinaryService: CloudinaryService);
    findAll(): Promise<import("./entities/user.entity").User[]>;
    create(dto: CreateUserDto): Promise<import("./entities/user.entity").User>;
    getProfile(userId: number): Promise<import("./entities/user.entity").User>;
    updateProfile(userId: number, body: any): Promise<import("./entities/user.entity").User>;
    uploadAvatar(file: Express.Multer.File, userId: number): Promise<import("./entities/user.entity").User>;
    remove(id: number, role: string): Promise<void>;
}
