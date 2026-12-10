import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Post, Prisma } from '../generated/prisma/client.js';

@Injectable()
export class PostsDataService {
  constructor(private readonly prisma: PrismaService) {}

  async findUserProfile(userId: number): Promise<{ id: number } | null> {
    return await this.prisma.userProfile.findUnique({
      where: { userId },
      select: { id: true },
    });
  }

  async createNewPost(
    data: Omit<Prisma.PostCreateInput, 'user'>,
    profileId: number,
  ): Promise<Post> {
    return await this.prisma.post.create({
      data: {
        title: data.title,
        content: data.content,
        userProfileId: profileId,
      },
    });
  }

  async findAllPostsByUser(profileId: number): Promise<Post[]> {
    return await this.prisma.post.findMany({
      where: {
        userProfileId: profileId,
      },
    });
  }

  async findOnePost(id: number, profileId: number): Promise<Post | null> {
    return await this.prisma.post.findUnique({
      where: { id, userProfileId: profileId },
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
