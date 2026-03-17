import { Component, inject, OnInit } from '@angular/core';
import { ProfileService } from './service/profile.service';
import { profile } from './interface/profile.interface';
import { ViewComponent } from "../view/view.component";
import { userPost } from './interface/user-post.interface';
import { CommentComponent } from "../feed/component/feed-sec/component/comment/comment.component";
import { PostsService } from '../../core/services/posts.service';

@Component({
  selector: 'app-profile',
  imports: [ViewComponent, CommentComponent],

templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  private readonly profileService = inject(ProfileService);
  private readonly postsService=inject(PostsService)
  ngOnInit(): void {
    this.getProfile()
  }
  userId:string=""
  userPostId:string=""
  userProfile: profile = {} as profile;
  userPosts: userPost[] = []
   getPosts(): void{
    
     this.profileService.getUserPosts(this.userId).subscribe({
        next: (res) => {
          if (res.success) {
            
            console.log(res.data.posts)
            this.userPosts = res.data.posts
            this.userPostId=res.data.posts.id
         }
       },
       error: (err) => {
           console.log(err)
        
        },
      
     })
    }
   getProfile(): void{
    
     this.profileService.getProfile().subscribe({
        next: (res) => {
          if (res.success) {
            this.userProfile = res.data.user
           this.userId=this.userProfile._id
            console.log(this.userProfile)
            this.getPosts()
         }
       },
       error: (err) => {
           console.log(err)
        
        },
      
     })
  }
   DeletePost(e: string) {
    this.postsService.deletePost(e).subscribe({
        next: (res) => {
        console.log(res)
        if (res.success) {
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
