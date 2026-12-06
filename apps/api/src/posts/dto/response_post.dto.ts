import { ResponsePost } from '../entities/post.entity.js';

export class ResponsePostDto {
  id: number;
  title: string;
  content: string;
  userId: number;
  constructor(post: ResponsePost) {
    this.id = post.id;
    this.title = post.title;
    this.content = post.content;
    this.userId = post.userId;
  }
}
