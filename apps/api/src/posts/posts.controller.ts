import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PostsService } from './posts.service.js';
import { CreatePostDto } from './dto/create-post.dto.js';
import { UpdatePostDto } from './dto/update-post.dto.js';
import { CurrentUser } from '@nestjs/authentication';
import { UserResponseDto } from '../users/dto/user-response.dto.js';
import { ResponsePostDto } from './dto/response_post.dto.js';
import { CreateProfileDto } from '../profiles/dto/create-profile.dto.js';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  async createNewPost(
    @Body() createPostDto: CreatePostDto,
    @CurrentUser() user: UserResponseDto,
  ): Promise<ResponsePostDto> {
    return this.postsService.createNewPost(createPostDto, user.id);
  }

  @Get('my')
  async findAllPostsByUser(
    @CurrentUser() user: UserResponseDto,
  ): Promise<ResponsePostDto[]> {
    const posts = await this.postsService.findAllPostsByUser(user.id);
    return posts.map((post) => new ResponsePostDto(post));
  }

  @Get(':id')
  async findOnePost(
    @Param('id') id: number,
    @CurrentUser() user: UserResponseDto,
  ): Promise<ResponsePostDto> {
    const post = await this.postsService.findOnePost(id, user.id);
    return new ResponsePostDto(post);
  }

  @Patch(':id')
  async updatePost(
    @Param('id') id: number,
    @Body() updatePostDto: UpdatePostDto,
    @CurrentUser() user: UserResponseDto,
  ): Promise<ResponsePostDto> {
    const post = await this.postsService.updatePost(id, updatePostDto, user.id);
    return new ResponsePostDto(post);
  }

  @Delete(':id')
  async removePost(
    @Param('id') id: number,
    @CurrentUser() user: UserResponseDto,
  ): Promise<ResponsePostDto> {
    return await this.postsService.removePost(id, user.id);
  }
}
