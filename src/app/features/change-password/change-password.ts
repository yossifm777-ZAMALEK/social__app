import { Component, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NavbarAuthComponent } from '../navbar-auth/navbar-auth.component';
import { PostsService } from '../../core/services/posts.service';

@Component({
  selector: 'app-change-password',
  imports: [ReactiveFormsModule, NavbarAuthComponent, RouterLink],
  templateUrl: './change-password.html',
  styleUrl: './change-password.css',
})
export class ChangePassword {

private readonly postsService=inject(PostsService);
  private readonly router = inject(Router)
  msgError: string = "";

  passwordForm: FormGroup = new FormGroup({
    password: new FormControl('', [Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]),
    newPassword: new FormControl('', [Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]),
    confirmPassword: new FormControl('', Validators.required)
  },{validators:[this.errRePass]});
submit() {

  if (this.passwordForm.valid) {

    const data = { ...this.passwordForm.value };

    delete data.confirmPassword;   // نحذف confirmPassword قبل الإرسال

    this.postsService.ChangePassword(data).subscribe({
      next: (res) => {
        console.log(res)
        this.router.navigate(['/feed'])
      },
      error: (err) => {
        console.log(err)
        this.msgError = err.error.message
      },
    })

  } else {
    this.passwordForm.markAllAsTouched()
  }

}
 errRePass(group: AbstractControl) {
  const newPassword = group.get('newPassword')?.value
  const confirmPassword = group.get('confirmPassword')?.value

  if (confirmPassword !== newPassword && confirmPassword !== "") {
    group.get('confirmPassword')?.setErrors({ nasa: true })
    return { nasa: true }
  }

  return null
}
    showPass(pass: HTMLInputElement): void{
    if (pass.type === "password") {
      pass.type = 'text'
    } else {
      pass.type="password"
    }
  }

}
