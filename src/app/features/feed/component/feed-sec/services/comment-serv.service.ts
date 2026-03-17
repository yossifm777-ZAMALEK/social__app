import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CommentServService {

    
  private readonly httpClient=inject(HttpClient)
  getComment(postId:string): Observable <any> {
   return this.httpClient.get(environment.baseUrl+`/posts/${postId}/comments?page=1&limit=10`)
  }
    createComments(data:object,postId:string): Observable<any>{
    return this.httpClient.post(environment.baseUrl + `/posts/${postId}/comments`,data)
    
  }
    deleteComments(postId:string,commentId:string): Observable<any>{
    return this.httpClient.delete(environment.baseUrl + `/posts/${postId}/comments/${commentId}`)
    
  }
    updataComments(postId:string,commentId:string,data:object): Observable<any>{
    return this.httpClient.put(environment.baseUrl + `/posts/${postId}/comments/${commentId}`,data)
    
  }
}
