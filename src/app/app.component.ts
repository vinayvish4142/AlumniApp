import { Component, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SharedModule } from './shared/shared.module';
import { MaterialModule } from './material/material.module';
import { SideMenuComponent } from './Pages/side-menu/side-menu.component';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { MatSidenav } from '@angular/material/sidenav';
import { ApiService } from './Services/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,SharedModule,MaterialModule,SideMenuComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'], // Corrected from `styleUrl` to `styleUrls`
})
export class AppComponent {
  @ViewChild('sideNav', { static: false }) sideNav: MatSidenav | null = null;
  title = 'AlumniApp';
  isSideNav: boolean = false;
  isLoggedIn = false;
  public pageName: string | null = null;
  public rootName: string | null = null;

  constructor(private router: Router, public api: ApiService) {
    this.api.isLoggedIn$.subscribe((status) => {
      this.isLoggedIn = status;
    });
  }

  isDashboard = false;

  ngOnInit() {
    // Subscribe to router events
    // this.router.events
    //   .pipe(filter((event) => event instanceof NavigationEnd)) // Filters only NavigationEnd events
    //   .subscribe(() => {
    //     this.isDashboard =
    //       this.router.url.includes('MB/Compose') ||
    //       this.router.url.includes('PhotoGallery/PhotoGallery') ||
    //       this.router.url.includes('Alumni/Alumni') 

    //     // Extract pageName and rootName
    //     const urlParts = this.router.url.replace('/', '').split('/');
    //     this.pageName = urlParts[1] || null; // Second part of the path
    //     this.rootName = urlParts[0] || null; // First part of the path
    //   });
  }
}
