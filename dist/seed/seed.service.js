"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var SeedService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const config_1 = require("@nestjs/config");
const user_entity_1 = require("../users/entities/user.entity");
const role_enum_1 = require("../users/entities/role.enum");
let SeedService = SeedService_1 = class SeedService {
    usersRepository;
    configService;
    logger = new common_1.Logger(SeedService_1.name);
    constructor(usersRepository, configService) {
        this.usersRepository = usersRepository;
        this.configService = configService;
    }
    async onApplicationBootstrap() {
        await this.seedUsers();
    }
    async seedUsers() {
        const userCount = await this.usersRepository.count();
        if (userCount > 0) {
            this.logger.log('Users already seeded, skipping...');
            return;
        }
        const masterPassword = this.configService.get('MASTER_PASSWORD');
        const users = [
            {
                username: 'admin',
                password: masterPassword,
                role: role_enum_1.Role.ADMIN,
            },
            {
                username: 'user1',
                password: 'user123',
                role: role_enum_1.Role.USER,
            },
            {
                username: 'user2',
                password: 'user123',
                role: role_enum_1.Role.USER,
            },
        ];
        for (const userData of users) {
            const user = this.usersRepository.create(userData);
            await this.usersRepository.save(user);
            this.logger.log(`Created user: ${user.username} (${user.role})`);
        }
        this.logger.log('Database seeding completed');
    }
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = SeedService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        config_1.ConfigService])
], SeedService);
//# sourceMappingURL=seed.service.js.map