import { Component, Output, EventEmitter } from '@angular/core';
import { MaterialModule } from '../../../material/material.module';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { ApiService } from '../../../Services/api.service';
@Component({
  selector: 'page-header',
  standalone: true,
  imports: [MaterialModule],
  templateUrl: './page-header.component.html',
  styleUrls: ['./page-header.component.css'] // Note: Corrected `styleUrl` to `styleUrls`
})
export class PageHeaderComponent {
  @Output() menuClicked = new EventEmitter<boolean>();
  public _userName: string | null = null;

  responseMsg: string = '';
  
  constructor(public api:ApiService,private router:Router){
   this.checkname();
    

  }
  checkname(){
    this._userName = this.api.getTokenUserInfo()?.name || null;
  }

  
  logout(): void {
    localStorage.removeItem('access_token');  
    window.location.href = '/login';  
  }
  
  
}
