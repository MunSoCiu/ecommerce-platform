import { JwtService } from "@nestjs/jwt";
import { Repository } from "typeorm";
import { User } from "../users/entities/user.entity";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";
export declare class AuthService {
    private jwtService;
    private userRepo;
    constructor(jwtService: JwtService, userRepo: Repository<User>);
    register(dto: RegisterDto): Promise<{
        accessToken: string;
        refreshToken: string;
        user: User;
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
        user: User;
    }>;
    refreshToken(token: string): Promise<{
        accessToken: string;
        refreshToken: string;
        user: User;
    }>;
    private generateTokens;
}
