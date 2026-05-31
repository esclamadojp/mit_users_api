import { OnApplicationBootstrap } from '@nestjs/common';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { User } from '../users/entities/user.entity';
export declare class SeedService implements OnApplicationBootstrap {
    private usersRepository;
    private configService;
    private readonly logger;
    constructor(usersRepository: Repository<User>, configService: ConfigService);
    onApplicationBootstrap(): Promise<void>;
    private seedUsers;
}
