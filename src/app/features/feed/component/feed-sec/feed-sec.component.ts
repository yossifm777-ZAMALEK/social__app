import { Component, inject, OnInit } from '@angular/core';
import { PostsService } from '../../../../core/services/posts.service';
import { Post } from '../../../../core/models/posts.interface';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommentComponent } from './component/comment/comment.component';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-feed-sec',
  standalone: true,
  imports: [ReactiveFormsModule, CommentComponent, RouterLink],
  templateUrl: './feed-sec.component.html',
  styleUrl: './feed-sec.component.css',
})
export class FeedSecComponent implements OnInit {

  postList: Post[] = []

  loading = false
  loading2 = false

  userId: string = ""
  nameUser: string = ""
  userImage: string = ""

  saveFile!: File
  imgUrl: any

  textC = new FormControl("")
  privacy = new FormControl("public")

  isEditing = false
  editPostId = ""

  private readonly postsService = inject(PostsService)

  ngOnInit(): void {

    this.getAllPosts()

    this.userId = JSON.parse(localStorage.getItem("socialUser")!)?._id
    this.nameUser = JSON.parse(localStorage.getItem("socialUser")!)?.name
    this.userImage = JSON.parse(localStorage.getItem("socialUser")!)?.photo

  }

  getAllPosts() {

    this.postsService.getAllPosts().subscribe({

      next: (res) => {
        this.postList = res.data.posts
      },

      error: (err) => {
        console.log(err)
      }

    })

  }

  selectFile(e: Event) {

    const input = e.target as HTMLInputElement

    if (input.files) {

      this.saveFile = input.files[0]

      this.readUrl(this.saveFile)

    }

  }

  readUrl(file: File) {

    const reader = new FileReader()

    reader.readAsDataURL(file)

    reader.onload = (e) => {
      this.imgUrl = e.target?.result
    }

  }

  removeImage() {

    this.imgUrl = null
    this.saveFile = undefined as any

  }

  editPost(post: Post) {

    this.isEditing = true

    this.editPostId = post._id

    this.textC.setValue(post.body)

    this.privacy.setValue(post.privacy)

    if (post.image) {
      this.imgUrl = post.image
    }

  }

  submitForm(e: Event, form: HTMLFormElement) {

    e.preventDefault()

    this.loading2 = true

    const formData = new FormData()

    if (this.textC.value) {
      formData.append("body", this.textC.value)
    }

    if (this.privacy.value) {
      formData.append("privacy", this.privacy.value)
    }

    if (this.saveFile) {
      formData.append("image", this.saveFile)
    }

    if (this.isEditing) {

      this.postsService.updatePost(this.editPostId, formData).subscribe({

        next: () => {

          this.getAllPosts()

          this.isEditing = false

          form.reset()

          this.imgUrl = ""

        },

        error: (err) => {
          console.log(err)
        },

        complete: () => {
          this.loading2 = false
        }

      })

    }

    else {

      this.postsService.createPosts(formData).subscribe({

        next: () => {

          this.getAllPosts()

          form.reset()

          this.imgUrl = ""

        },

        error: (err) => {
          console.log(err)
        },

        complete: () => {
          this.loading2 = false
        }

      })

    }

  }

  DeletePost(id: string) {

    this.postsService.deletePost(id).subscribe({

      next: () => {
        this.getAllPosts()
      },

      error: (err) => {
        console.log(err)
      }

    })

  }

}