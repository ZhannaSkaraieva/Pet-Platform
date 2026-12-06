import { ConflictException, Injectable, Query } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma, User } from '../generated/prisma/client.js';

@Injectable()
export class UsersDataService {
  constructor(private readonly prisma: PrismaService) {}

  async createUser(data: Prisma.UserCreateInput): Promise<User> {
    try {
      return await this.prisma.user.create({ data });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('User with this email already exists');
      }

      throw error;
    }
  }

  async findAll(data: Prisma.UserFindManyArgs): Promise<User[]> {
    return await this.prisma.user.findMany(data);
  }

  async findOne(id?: number, email?: string): Promise<User | null> {
    return await this.prisma.user.findFirst({
      where: {
        ...(id && { id }),
        ...(email && { email }),
      },
    });
  }

  async update(id: number, data: Prisma.UserUpdateInput): Promise<User> {
    return await this.prisma.user.update({
      where: { id },
      data: data,
    });
  }

  async delete(id: number): Promise<User> {
    return await this.prisma.user.delete({
      where: { id },
    });
  }

  async updatePasswordHash(id: number, passwordHash: string): Promise<User> {
    return await this.prisma.user.update({
      where: { id },
      data: { passwordHash },
    });
  }
}
