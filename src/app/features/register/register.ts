import { Component, inject } from '@angular/core';
import {AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms"
import { AuthService } from '../../core/auth/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Subscriber, Subscription } from 'rxjs';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { NavbarAuthComponent } from "../navbar-auth/navbar-auth.component";
@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, RouterLinkActive, NavbarAuthComponent],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  registerForm: FormGroup = new FormGroup({
    
    
  name: new FormControl("",[Validators.required,Validators.minLength(3)]),
  username: new FormControl(""),
  email: new FormControl("",[Validators.required,Validators.email]),
  dateOfBirth: new FormControl("",Validators.required),
  gender:new FormControl("",Validators.required),
  password: new FormControl("",[Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]),
  rePassword: new FormControl("",Validators.required)

  },{validators:[this.errRePass]})
  msgError: string = "";
  loading: boolean = false;
  registerun: Subscription =  new Subscription();
 
  errRePass(group: AbstractControl) {
    const password = group.get('password')?.value
   const repassword = group.get('rePassword')?.value
   if (repassword !== password && repassword !== "") {
     group.get('rePassword')?.setErrors({ nasa: true })
     return{nasa:true}
     
   } else {
     return null
   }
  }

  showPass(pass: HTMLInputElement): void{
    if (pass.type === "password") {
      pass.type = 'text'
    } else {
      pass.type="password"
    }
  }
  submit(): void{
    if (this.registerForm.valid) {
      this.loading = true
      this.registerun.unsubscribe()
      this.registerun=this.authService.signUp(this.registerForm.value).subscribe({
        next: (res) => {
          if (res.success) {
            this.router.navigate(['/login'])
            console.log(res)
         }
       },
        error: (err:HttpErrorResponse) => {
          this.msgError = err.error.message
          this.loading = false;
        },
        complete: () => {
          this.loading = false;
          
        },
     })
    }
    else {
      this.registerForm.markAllAsTouched()
    }
    
  }
  


}
