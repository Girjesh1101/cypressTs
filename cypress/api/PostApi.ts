import { BaseApi } from './BaseApi';
import { Post } from '../types';

export class PostApi extends BaseApi {
  private endpoint = '/posts';

  getAllPosts() {
    return this.get<Post[]>(this.endpoint);
  }

  getPostById(id: number) {
    return this.get<Post>(`${this.endpoint}/${id}`);
  }

  createPost(post: Post) {
    return this.post<Post>(this.endpoint, post);
  }

  updatePost(id: number, post: Post) {
    return this.put<Post>(`${this.endpoint}/${id}`, post);
  }

  deletePost(id: number) {
    return this.delete(`${this.endpoint}/${id}`);
  }
}
