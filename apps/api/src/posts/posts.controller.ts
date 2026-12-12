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
    @Param('petId', ParseIntPipe) petId: number,
    @Body() dto: CreatePostDto,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePostDto> {
    const post = await this.postsService.createNewPost(petId, dto, userId);
    return new ResponsePostDto(post);
  }

  @Get('my')
  async findAllPostsByPet(
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePostDto[]> {
    const posts = await this.postsService.findAllPostsByPet(petId, userId);
    return posts.map((post) => new ResponsePostDto(post));
  }

  @Get(':id')
  async findOnePost(
    @Param('id', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePostDto> {
    const post = await this.postsService.findOnePost(id, petId, userId);
    return new ResponsePostDto(post);
  }

  @Patch(':id')
  async updatePost(
    @Param('id', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @Body() dto: UpdatePostDto,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePostDto> {
    const post = await this.postsService.updatePost(id, petId, dto, userId);
    return new ResponsePostDto(post);
  }

  @Delete(':id')
  async removePost(
    @Param('id', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePostDto> {
    return await this.postsService.removePost(id, petId, userId);
  }
}
