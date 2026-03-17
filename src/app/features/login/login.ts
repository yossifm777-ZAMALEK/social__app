import { Component, inject } from '@angular/core';
import { NavbarAuthComponent } from "../navbar-auth/navbar-auth.component";
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  imports: [NavbarAuthComponent, RouterLink, RouterLinkActive, ɵInternalFormsSharedModule,ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  logInForm: FormGroup = new FormGroup({
    
    
  
  login: new FormControl("",[Validators.required,Validators.minLength((3))]),
 
  password: new FormControl("",[Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]),
 

  })
  msgError: string = "";
  loading: boolean = false;
  logInun: Subscription =  new Subscription();
 

  submit(): void{
    if (this.logInForm.valid) {
      this.loading = true
      this.logInun.unsubscribe()
      this.logInun=this.authService.signin(this.logInForm.value).subscribe({
        next: (res) => {
          if (res.success) {
            this.router.navigate(['/feed'])
            localStorage.setItem("socialToken",res.data.token)
            localStorage.setItem("socialUser",JSON.stringify(res.data.user))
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
      this.logInForm.markAllAsTouched()
    }
    
  }
    showPass(pass: HTMLInputElement): void{
    if (pass.type === "password") {
      pass.type = 'text'
    } else {
      pass.type="password"
    }
  }
  forgotPassword() {
    this.router.navigate(["/change"])
    
  }
  

}
