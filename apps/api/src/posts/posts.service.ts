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

  private async findPetProfile(petId: number, userId: number): Promise<number> {
    const profile = await this.postsDataService.findPetProfile(petId, userId);
    if (!profile) {
      throw new NotFoundException('Users Profile not found');
    }
    return profile.id;
  }

  async createNewPost(
    petId: number,
    createPost: CreatePost,
    userId: number,
  ): Promise<ResponsePost> {
    const petProfileId = await this.findPetProfile(petId, userId);
    return await this.postsDataService.createNewPost(createPost, petProfileId);
  }

  async findAllPostsByPet(
    petId: number,
    userId: number,
  ): Promise<ResponsePost[]> {
    const profileId = await this.findPetProfile(petId, userId);
    return await this.postsDataService.findAllPostsByPet(profileId);
  }

  async findOnePost(
    id: number,
    petId: number,
    userId: number,
  ): Promise<ResponsePost> {
    const profileId = await this.findPetProfile(petId, userId);
    const post = await this.postsDataService.findOnePost(id, profileId);
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    return post;
  }

  async updatePost(
    id: number,
    petId: number,
    updatePost: UpdatePost,
    userId: number,
  ): Promise<ResponsePost> {
    const post = await this.findOnePost(id, petId, userId);
    return await this.postsDataService.updatePost(post.id, updatePost);
  }

  async removePost(
    id: number,
    petId: number,
    userId: number,
  ): Promise<ResponsePost> {
    const post = await this.findOnePost(id, petId, userId);
    return await this.postsDataService.removePost(post.id);
  }
}
