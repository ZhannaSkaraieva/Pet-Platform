export interface CreatePost {
  title: string;
  content: string;
}
export interface PostCreateInput extends CreatePost {
  userId: number;
}

export interface UpdatePost {
  title?: string;
  content?: string;
}

export interface ResponsePost {
  id: number;
  title: string;
  content: string;
  userId: number;
}
