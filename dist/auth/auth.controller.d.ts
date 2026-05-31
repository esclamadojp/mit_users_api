import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { UsersService } from '../users/users.service';
import { Role } from '../users/entities/role.enum';
import { User } from '../users/entities/user.entity';
export declare class AuthController {
    private authService;
    private usersService;
    constructor(authService: AuthService, usersService: UsersService);
    login(loginDto: LoginDto): Promise<{
        access_token: string;
        user: {
            id: number;
            username: string;
            role: Role;
        };
    }>;
    register(createUserDto: CreateUserDto): Promise<{
        id: number;
        username: string;
        role: Role;
    }>;
    getProfile(user: User): Promise<{
        id: number;
        username: string;
        role: Role;
    }>;
}
