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
import { ApiBearerAuth } from '@nestjs/swagger';
@ApiBearerAuth()
@Controller('pets/:petId/posts')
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

  @Get()
  async findAllPostsByPet(
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePostDto[]> {
    const posts = await this.postsService.findAllPostsByPet(petId, userId);
    return posts.map((post) => new ResponsePostDto(post));
  }

  @Get(':postId')
  async findOnePost(
    @Param('postId', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePostDto> {
    const post = await this.postsService.findOnePost(id, petId, userId);
    return new ResponsePostDto(post);
  }

  @Patch(':postId')
  async updatePost(
    @Param('postId', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @Body() dto: UpdatePostDto,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePostDto> {
    const post = await this.postsService.updatePost(id, petId, dto, userId);
    return new ResponsePostDto(post);
  }

  @Delete(':postId')
  async removePost(
    @Param('postId', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePostDto> {
    const post = await this.postsService.removePost(id, petId, userId);
    return new ResponsePostDto(post);
  }
}
