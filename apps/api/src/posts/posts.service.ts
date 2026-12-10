import { Injectable, NotFoundException } from '@nestjs/common';
import { PostsDataService } from './posts.data-service.js';
import {
  CreatePost,
  ResponsePost,
  UpdatePost,
} from './entities/post.entity.js';

@Injectable()
export class PostsService {
  constructor(private readonly postsDataService: PostsDataService) {}

  private async findUserProfile(userId: number): Promise<number> {
    const profile = await this.postsDataService.findUserProfile(userId);
    if (!profile) {
      throw new NotFoundException('Users Profile not found');
    }
    return profile.id;
  }

  async createNewPost(
    createPost: CreatePost,
    userId: number,
  ): Promise<ResponsePost> {
    const profileId = await this.findUserProfile(userId);
    return await this.postsDataService.createNewPost(createPost, profileId);
  }

  async findAllPostsByUser(userId: number): Promise<ResponsePost[]> {
    const profileId = await this.findUserProfile(userId);
    return await this.postsDataService.findAllPostsByUser(profileId);
  }

  async findOnePost(id: number, userId: number): Promise<ResponsePost> {
    const profileId = await this.findUserProfile(userId);
    const post = await this.postsDataService.findOnePost(id, profileId);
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
    const post = await this.findOnePost(id, userId);
    return await this.postsDataService.updatePost(post.id, updatePost);
  }

  async removePost(id: number, userId: number): Promise<ResponsePost> {
    const post = await this.findOnePost(id, userId);
    return await this.postsDataService.removePost(post.id);
  }
}
