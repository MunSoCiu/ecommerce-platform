import { AuthService } from "./auth.service";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        accessToken: string;
        refreshToken: string;
        user: import("../users/entities/user.entity").User;
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
        user: import("../users/entities/user.entity").User;
    }>;
    refresh(token: string): Promise<{
        accessToken: string;
        refreshToken: string;
        user: import("../users/entities/user.entity").User;
    }>;
    profile(user: any): Promise<any>;
}
