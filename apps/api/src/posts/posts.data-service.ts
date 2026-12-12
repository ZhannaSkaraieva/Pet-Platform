import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Post, Prisma } from '../generated/prisma/client.js';

@Injectable()
export class PostsDataService {
  constructor(private readonly prisma: PrismaService) {}

  async findPetProfile(
    petId: number,
    userId: number,
  ): Promise<{ id: number } | null> {
    return await this.prisma.userProfile.findUnique({
      where: { petId, userId },
      select: { id: true },
    });
  }

  async createNewPost(
    data: Omit<Prisma.PostCreateInput, 'user'>,
    petProfileId: number,
  ): Promise<Post> {
    return await this.prisma.post.create({
      data: {
        title: data.title,
        content: data.content,
        petId: petProfileId,
      },
    });
  }

  async findAllPostsByPet(profileId: number): Promise<Post[]> {
    return await this.prisma.post.findMany({
      where: {
        petId: profileId,
      },
    });
  }

  async findOnePost(id: number, profileId: number): Promise<Post | null> {
    return await this.prisma.post.findUnique({
      where: { id, petId: profileId },
    });
  }

  async updatePost(id: number, data: Prisma.PostUpdateInput): Promise<Post> {
    return await this.prisma.post.update({
      where: { id },
      data,
    });
  }

  async removePost(id: number): Promise<Post> {
    return await this.prisma.post.delete({
      where: { id },
    });
  }
}
