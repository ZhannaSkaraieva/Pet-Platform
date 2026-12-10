import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UserResponseDto } from './dto/user-response.dto.js';
import { FindUsersDto } from './dto/user-find.dto.js';
import { UpdateUserDto } from './dto/user-update.dto.js';
import { Public } from '../auth/guard/public.decorator.js';
import { Public as AuthPublic } from '@nestjs/authentication';
import { CreateUserDto } from './dto/user-create.dto.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Public()
  //Post /users
  @Post()
  async createUser(@Body() dto: CreateUserDto): Promise<UserResponseDto> {
    const user = await this.usersService.createUser(dto);
    return new UserResponseDto(user);
  }

  //Get /users/all
  @Get('all')
  async findAllUsers(@Query() dto: FindUsersDto): Promise<UserResponseDto[]> {
    const users = await this.usersService.findAllUsers(dto);
    return users.map((user) => new UserResponseDto(user));
  }
  //Get users/:id
  @Get(':id')
  async findById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<UserResponseDto> {
    return await this.usersService.findById(id);
  }

  //Patch users/:id
  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUserDto,
  ): Promise<UserResponseDto> {
    return await this.usersService.updateUser(id, dto);
  }

  //Delete users/:id
  @Delete(':id')
  async delete(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<UserResponseDto> {
    return await this.usersService.deleteUser(id);
  }
}
