import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Post } from '../generated/prisma/client.js';
import { PostCreateInput } from '../generated/prisma/models.js';
import { UpdatePostDto } from './dto/update-post.dto.js';

@Injectable()
export class PostsDataService {
  constructor(private readonly prisma: PrismaService) {}

  async createNewPost(
    data: Omit<PostCreateInput, 'user'>,
    userId: number,
  ): Promise<Post> {
    return await this.prisma.post.create({
      data: {
        title: data.title,
        content: data.content,
        user: { connect: { id: userId } },
      },
    });
  }

  async findAllPostsByUser(userId: number): Promise<Post[]> {
    return await this.prisma.post.findMany({
      where: {
        userId: userId,
      },
    });
  }

  async findOnePost(id: number, userId: number): Promise<Post | null> {
    return await this.prisma.post.findUnique({
      where: { id: id, userId: userId },
    });
  }

  async updatePost(
    id: number,
    updatePostDto: UpdatePostDto,
    userId: number,
  ): Promise<Post> {
    return await this.prisma.post.update({
      where: { id, userId },
      data: updatePostDto,
    });
  }

  async removePost(id: number, userId: number): Promise<Post> {
    return await this.prisma.post.delete({
      where: { id, userId },
    });
  }
}
