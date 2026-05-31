import { Role } from '../entities/role.enum';
export declare class CreateUserDto {
    username: string;
    password: string;
    role?: Role;
}
