import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn:'root' })
export class PostService {
  base = 'http://localhost:8080/posts';

  constructor(private http:HttpClient){}

  getPosts(){ return this.http.get(this.base); }
  createPost(uid:number,data:any){ return this.http.post(`${this.base}/user/${uid}`,data); }
}
