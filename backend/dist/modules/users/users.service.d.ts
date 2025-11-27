import { Repository } from "typeorm";
import { User } from "./entities/user.entity";
import { CreateUserDto } from "./dto/create-user.dto";
export declare class UsersService {
    private userRepo;
    constructor(userRepo: Repository<User>);
    findAll(): Promise<User[]>;
    findOne(id: number): Promise<User>;
    create(dto: CreateUserDto): Promise<User>;
    updateProfile(id: number, data: Partial<User>): Promise<User>;
    remove(id: number, requesterRole: string): Promise<void>;
}
