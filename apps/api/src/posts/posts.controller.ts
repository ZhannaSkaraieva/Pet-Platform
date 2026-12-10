import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { PostsService } from './posts.service.js';
import { CreatePostDto } from './dto/create-post.dto.js';
import { UpdatePostDto } from './dto/update-post.dto.js';
import { CurrentUser } from '@nestjs/authentication';
import { ResponsePostDto } from './dto/response_post.dto.js';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  async createNewPost(
    @Body() dto: CreatePostDto,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePostDto> {
    const post = await this.postsService.createNewPost(dto, userId);
    return new ResponsePostDto(post);
  }

  @Get('my')
  async findAllPostsByUser(
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePostDto[]> {
    const posts = await this.postsService.findAllPostsByUser(userId);
    return posts.map((post) => new ResponsePostDto(post));
  }

  @Get(':id')
  async findOnePost(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePostDto> {
    const post = await this.postsService.findOnePost(id, userId);
    return new ResponsePostDto(post);
  }

  @Patch(':id')
  async updatePost(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePostDto,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePostDto> {
    const post = await this.postsService.updatePost(id, dto, userId);
    return new ResponsePostDto(post);
  }

  @Delete(':id')
  async removePost(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePostDto> {
    return await this.postsService.removePost(id, userId);
  }
}
