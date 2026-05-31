import { Role } from './role.enum';
export declare class User {
    id: number;
    username: string;
    password: string;
    role: Role;
    createdAt: Date;
    updatedAt: Date;
    hashPassword(): Promise<void>;
    validatePassword(password: string): Promise<boolean>;
}
