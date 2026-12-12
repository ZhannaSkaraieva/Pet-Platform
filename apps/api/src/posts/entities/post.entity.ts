export interface CreatePost {
  title: string;
  content: string;
}
export interface PostCreateInput extends CreatePost {
  petId: number;
}

export interface UpdatePost {
  title?: string;
  content?: string;
}

export interface ResponsePost {
  id: number;
  title: string;
  content: string;
  petId: number;
}
