import { Component, inject, input, OnInit } from '@angular/core';
import { CommentServService } from '../../services/comment-serv.service';
import { Input } from '@angular/core';
import { AllComments } from './all-comments.interface';
import { FormControl, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-comment',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
templateUrl: './comment.component.html',
  styleUrl: './comment.component.css',
})
export class CommentComponent implements OnInit {
  @Input() postId!: string;
  saveImage!: File
  userId:string=""
  imgUrl: any
 textContent:FormControl=new FormControl("")
   ngOnInit():void{
     this.getAllComment()
     this.userId = JSON.parse(localStorage.getItem("socialUser")!)?._id;
     
    
  }
  dataComments:AllComments[]=[]
  private readonly commentService = inject(CommentServService)
  getAllComment() {
    this.commentService.getComment(this.postId).subscribe({
        next: (res) => {
        console.log(res.data.comments)
        this.dataComments=res.data.comments
      },
      error: (err) => {
        console.log(err)
       
      }
     
    })
    
       
  }

    selectImage(e:Event) {
  const input=  e.target as HTMLInputElement;
    
      console.log(input.files)
    if (input.files) {
      this.saveImage = input.files[0];
      this.readUrl( this.saveImage)
  
console.log(this.saveImage)
    }
  }
  readUrl(i:File) {
    const fileReader = new FileReader
    fileReader.readAsDataURL(i)
    fileReader.onload = (e)=>{
      this.imgUrl = e.target?.result
    }
  }
  removeImage() {
  this.imgUrl = null;
  this.saveImage = undefined as any;
  }
  
   submitForm(e: Event,form:HTMLFormElement) {
    
    
    e.preventDefault()
    this.formData = new FormData();
    this.listData(this.textContent.value,this.saveImage);
    this.commentService.createComments(this.formData,this.postId).subscribe({
       next: (res) => {
        console.log(res)
        if (res.success) {
         this.getAllComment()
          form.reset()
          this.imgUrl = ""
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
  formData = new FormData
  listData(text:any , image:any) {
    
    if (text) {
      this.formData.append('content', text)
    }
    if (image) {
     this. formData.append('image', image)
    }
  }
//  updataComment(commentId: string) {

//   const formData = new FormData();

//   if (this.textContent.value) {
//     formData.append('content', this.textContent.value);
//   }

//   if (this.saveImage) {
//     formData.append('image', this.saveImage);
//   }

//   this.commentService.updataComments(this.postId, commentId, formData).subscribe({
//     next: (res: any) => {
//       console.log(res)

//       if (res.success) {
//         this.getAllComment()
//       }
//     },

//     error: (err: any) => {
//       console.log(err)
//     }

//   })
// }
  deleteComment(data: string) {
     console.log("postId:", this.postId)
  console.log("commentId:", data)
    
    this.commentService.deleteComments(this.postId, data).subscribe({
      next: (res) => {
        console.log(res)
        if (res.success) {
          this.getAllComment()
        }
      
      },
      error: (err) => {
        console.log(err)
       
      }
    })
  }
}
