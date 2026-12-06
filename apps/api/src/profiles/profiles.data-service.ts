import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Profile } from './entities/profile.entity.js';
import { Prisma } from '../generated/prisma/client.js';

@Injectable()
export class ProfilesDataService {
  constructor(private readonly prisma: PrismaService) {}

  async findProfileByUserId(userId: number): Promise<Profile | null> {
    return await this.prisma.userProfile.findUnique({ where: { userId } });
  }

  async update(
    id: number,
    data: Prisma.UserProfileUpdateInput,
  ): Promise<Profile> {
    return await this.prisma.userProfile.update({ where: { id }, data });
  }
}
