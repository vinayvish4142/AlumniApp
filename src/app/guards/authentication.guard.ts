import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { AuthService } from './authentication.guard.spec';
import { Observable } from 'rxjs';
import { ApiService } from '../Services/api.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(private api:ApiService) {}

  canActivate(
    route:ActivatedRouteSnapshot,
    state:RouterStateSnapshot
    ): | Observable<boolean 
       | UrlTree> 
       | Promise<boolean | UrlTree> 
       | boolean | UrlTree {
    return this.api.isloggedIn();
  }
}
