import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../Services/api.service';
import { CommonModule } from '@angular/common';  // Import CommonModule
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],  // Include CommonModule here
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {


  loginForm!: FormGroup;
  responseMsg: string = '';

  constructor(private fb: FormBuilder, private api: ApiService,private router:Router) {
    this.loginForm = fb.group({
      userName: fb.control('', [Validators.required]),
      password: fb.control('', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(15),
      ]),
    });
  }

  login() {
    const loginInfo = {
      userName: this.loginForm.get('userName')?.value,
      password: this.loginForm.get('password')?.value,
    };

    this.api.login(loginInfo).subscribe({
      next: (result: any) => {
        if (result.toString() === 'Invalid') {
          this.responseMsg = 'Invalid Credentials.';
        } else {
          this.responseMsg = '';
          this.api.saveToken(result.toString());  
          this.router.navigateByUrl('/alumni/AlumniAdminDashboard');
        }
      },
      error: (err: any) => {
        console.error('Error: ', err);
      },
    });
  }

  // Getters for form controls
  get UserName(): FormControl {
    return this.loginForm.get('userName') as FormControl;
  }

  get Password(): FormControl {
    return this.loginForm.get('password') as FormControl;
  }
}
