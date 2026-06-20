import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import {userRegister, UserType } from '../../_models/userModel';
import { ApiService } from '../../Services/api.service';
@Component({
  standalone:true,
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  imports:[ReactiveFormsModule]
})
export class RegisterComponent implements OnInit {
  regForm!: FormGroup;  
  responseMsg:string='';

  constructor(private fb: FormBuilder,private api:ApiService) { }

  ngOnInit(): void {
    this.regForm = this.fb.group(
      {
        userName: ['', [Validators.required, Validators.minLength(5)]],
        name: ['', Validators.required],
        phone: ['', [Validators.required, Validators.pattern('^[0-9]+$')]], 
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmpassword: ['', Validators.required],
      },
      { validators: this.passwordMatchValidator }  
    );
  }

  registration(): void {
    if (this.regForm.valid) {
      let user: userRegister = {
        id:0,
        userName:this.regForm.get('userName')?.value,
        name:this.regForm.get('name')?.value,
        email:this.regForm.get('email')?.value,
        phone:this.regForm.get('phone')?.value,
        password:this.regForm.get('password')?.value,
        userType:UserType.USER,
        block:false,
        active:false,
        createdDate:''
       };
       this.api.createAccount(user).subscribe({
        next:(res:any)=>{
          console.log(res);
          this.responseMsg=res.toString();
        },
        error:(err:any)=>{
          console.log('Error: ');
          console.log(err);
        }
       })
       
      
    } else {
      console.log('Form is invalid');
    }
  }

  private passwordMatchValidator(group: FormGroup): { [key: string]: boolean } | null {
    const password = group.get('password')?.value;
    const confirmpassword = group.get('confirmpassword')?.value;
    return password === confirmpassword ? null : { notMatching: true };
  }
}
