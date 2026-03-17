import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ChangePassword } from './../../features/change-password/change-password';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private readonly httpClient = inject(HttpClient)


  header: object={
 
  }
  getAllPosts(): Observable<any>{
    return this.httpClient.get(environment.baseUrl + '/posts')
    
  }
  ChangePassword(data:object): Observable<any>{
    return this.httpClient.patch(environment.baseUrl + '/users/change-password',data)
    
  }
  createPosts(data:object): Observable<any>{
    return this.httpClient.post(environment.baseUrl + '/posts',data)
    
  }
 
  getSinglePost(postId: string): Observable<any> {
  return this.httpClient.get(
   environment.baseUrl +  `/posts/${postId}`
   
  );
}
updatePost(id: string, data: FormData) {
  return this.httpClient.put(`posts/${id}`, data);
}
  deletePost(postId: string): Observable<any> {
  return this.httpClient.delete(
   environment.baseUrl +  `/posts/${postId}`
   
  );
}
}
