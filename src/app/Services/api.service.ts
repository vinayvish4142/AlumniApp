import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { userRegister, UserType } from '../_models/userModel';
import { JwtHelperService } from '@auth0/angular-jwt';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);
  isLoggedIn$ = this.isLoggedInSubject.asObservable();
  private readonly baseUrl = 'http://localhost:5292/api/Registration/';

  constructor(private http: HttpClient,private jwt:JwtHelperService) {}

  createAccount(user: userRegister) {
    var url = `${this.baseUrl}RegisterUser`;
    return this.http.post(url, user, {
      responseType: 'text',
    });
  }

  login(loginInfo: any) {
    const params = new HttpParams()
      .set('username', loginInfo.userName)
      .set('password', loginInfo.password);

    var url = `${this.baseUrl}Login`;
    return this.http.get(url, {
      params,
      responseType: 'text',
    });
  }

  saveToken(token:string){
    localStorage.setItem('access_token',token);
    this.isLoggedInSubject.next(true);
  }

  isloggedIn():boolean{
    return !!localStorage.getItem('access_token')
  }

  deleteToken(){
    localStorage.removeItem('access_token');
    this.isLoggedInSubject.next(false);
    location.reload();
  }
  getTokenUserInfo(): userRegister | null{
    if(!this.isloggedIn()) return null;
    let token=this.jwt.decodeToken();
    let user:userRegister={
      id:token.id,
      userName:token.UserName,
      name:token.Name,
      phone:token.Phone,
      email:token.Email,
      password:token.Password,
      active:token.Active,
      block:token.Blocked,
      createdDate:token.CreatedDate,
      userType:token.UserType==='USER' ? UserType.USER: UserType.ADMIN
    };
    return user;
  }
}

 