import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto.js';
import { UpdatePostDto } from './dto/update-post.dto.js';
import { PostsDataService } from './posts.data-service.js';
import {
  CreatePost,
  ResponsePost,
  UpdatePost,
} from './entities/post.entity.js';
import { CurrentUser } from '@nestjs/authentication';
import { UserResponseDto } from '../users/dto/user-response.dto.js';

@Injectable()
export class PostsService {
  constructor(private readonly postsDataService: PostsDataService) {}

  async createNewPost(
    createPost: CreatePost,
    userId: number,
  ): Promise<ResponsePost> {
    return await this.postsDataService.createNewPost(createPost, userId);
  }

  async findAllPostsByUser(userId: number): Promise<ResponsePost[]> {
    return await this.postsDataService.findAllPostsByUser(userId);
  }

  async findOnePost(id: number, userId: number): Promise<ResponsePost> {
    const post = await this.postsDataService.findOnePost(id, userId);
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    return post;
  }

  async updatePost(
    id: number,
    updatePost: UpdatePost,
    userId: number,
  ): Promise<ResponsePost> {
    const post = await this.postsDataService.findOnePost(id, userId);
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    return await this.postsDataService.updatePost(id, updatePost, userId);
  }

  async removePost(id: number, userId: number): Promise<ResponsePost> {
    const post = await this.postsDataService.findOnePost(id, userId);
    if (!post) {
      throw new NotFoundException('Post not found');
    }

    return await this.postsDataService.removePost(id, userId);
  }
}
