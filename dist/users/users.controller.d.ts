import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Role } from './entities/role.enum';
import { User } from './entities/user.entity';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(createUserDto: CreateUserDto): Promise<{
        id: number;
        username: string;
        role: Role;
        createdAt: Date;
    }>;
    findAll(currentUser: User): Promise<{
        id: number;
        username: string;
        role: Role;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: number, currentUser: User): Promise<{
        id: number;
        username: string;
        role: Role;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: number, updateUserDto: UpdateUserDto, currentUser: User): Promise<{
        id: number;
        username: string;
        role: Role;
        updatedAt: Date;
    }>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
