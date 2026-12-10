import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { UsersDataService } from './user.data-service.js';
import type {
  FindUsers,
  UserCreate,
  UserResponse,
  UserUpdate,
} from './interface/user.interface.js';
import { PasswordHasher } from '@nestjs/authentication';

@Injectable()
export class UsersService {
  constructor(
    private readonly usersDataService: UsersDataService,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async createUser(userCreate: UserCreate): Promise<UserResponse> {
    const { email, password } = userCreate;
    if (!email) {
      throw new BadRequestException('The email is required');
    }
    const passwordHashed = await this.passwordHasher.hash(password);
    return await this.usersDataService.createUser({
      email: email,
      password: passwordHashed,
      isVerified: false, // New users are unverified by default);
    });
  }

  async findAllUsers(findUsers: FindUsers): Promise<UserResponse[]> {
    const { id, email, isVerified } = findUsers;

    const users = await this.usersDataService.findAll({
      where: {
        id: id,
        email: email,
        isVerified: isVerified,
      },
    });
    if (!users || users.length === 0) {
      throw new BadRequestException('No users found');
    }
    return users;
  }

  async findOne(id?: number, email?: string): Promise<UserResponse> {
    if (!id && !email) {
      throw new BadRequestException('Id or email is required');
    }
    const user = await this.usersDataService.findOne(id, email);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findById(id: number): Promise<UserResponse> {
    return await this.findOne(id);
  }

  async findByEmail(email: string): Promise<UserResponse> {
    return await this.findOne(undefined, email);
  }

  async updateUser(id: number, userUpdate: UserUpdate): Promise<UserResponse> {
    const user = await this.findOne(id);
    return await this.usersDataService.update(user.id, userUpdate);
  }

  async deleteUser(id: number): Promise<UserResponse> {
    const user = await this.findOne(id);
    return await this.usersDataService.delete(user.id);
  }

  async updatePasswordHash(id: number, passwordHash: string): Promise<void> {
    await this.usersDataService.updatePasswordHash(id, passwordHash);
  }
}
