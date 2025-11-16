import { Component } from '@angular/core';
import { PostService } from '../../services/post.service';

@Component({
  selector:'app-post-create',
  templateUrl:'./post-create.component.html'
})
export class PostCreateComponent{
  form={title:'',content:''};

  constructor(private postService:PostService){}

  create(){
    this.postService.createPost(1,this.form)
      .subscribe(res=>alert('Post Created'),err=>alert('Failed'));
  }
}
