import { Component, inject, OnInit } from '@angular/core';
import { CommentComponent } from "../feed/component/feed-sec/component/comment/comment.component";
import { ActivatedRoute, Router } from '@angular/router';
import { PostsService } from '../../core/services/posts.service';
import { Post } from '../../core/models/posts.interface';

@Component({
  selector: 'app-view',
  imports: [CommentComponent],
  templateUrl: './view.component.html',
  styleUrl: './view.component.css',
})
export class ViewComponent implements OnInit {
  private readonly activatedRoute=inject(ActivatedRoute)
  private readonly postsServic = inject(PostsService)
  postId: any
  postDetails: Post ={} as Post
   nameUser:string=""
  userImage: string = ""
  userId: string = "";
   private readonly router = inject(Router);
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((param) => {
      console.log(param.get("id"))
      this.postId = param.get("id")
      this.getPost()
      this.userId = JSON.parse(localStorage.getItem("socialUser")!)?._id;
        this.nameUser = JSON.parse(localStorage.getItem("socialUser")!)?.name;
    this.userImage = JSON.parse(localStorage.getItem("socialUser")!)?.photo;
    })
  }
  getPost() {
    this.postsServic.getSinglePost(this.postId).subscribe({
      next: (res) => {
        if (res.success) {
          console.log(res)
          this.postDetails=res.data.post
        }
      },
      error: (err) => {
        console.log(err)
      }
    })
  }
   DeletePost(e: string) {
    this.postsServic.deletePost(e).subscribe({
        next: (res) => {
        console.log(res)
        if (res.success) {
           this.router.navigate(['/feed'])
        }
      
      },
      error: (err) => {
        console.log(err)
       
      }
     ,
        complete: () => {
         ;
          
        }

    })
  }

}
