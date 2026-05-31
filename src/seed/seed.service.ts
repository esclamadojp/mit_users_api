import { Injectable, OnApplicationBootstrap, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { User } from '../users/entities/user.entity';
import { Role } from '../users/entities/role.enum';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private configService: ConfigService,
  ) {}

  async onApplicationBootstrap() {
    await this.seedUsers();
  }

  private async seedUsers() {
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
        role: Role.ADMIN,
      },
      {
        username: 'user1',
        password: 'user123',
        role: Role.USER,
      },
      {
        username: 'user2',
        password: 'user123',
        role: Role.USER,
      },
    ];

    for (const userData of users) {
      const user = this.usersRepository.create(userData);
      await this.usersRepository.save(user);
      this.logger.log(`Created user: ${user.username} (${user.role})`);
    }

    this.logger.log('Database seeding completed');
  }
}
