import { Component, TemplateRef, ViewChild } from '@angular/core';
import { MaterialModule, } from '../../material/material.module';
import { SideNavItem ,} from '../../_models/userModel';
import { RouterLink } from '@angular/router';
import { Router, NavigationEnd } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'side-menu',
  imports: [MaterialModule],
  templateUrl: './side-menu.component.html',
  styleUrl: './side-menu.component.css'
})
export class SideMenuComponent {
  @ViewChild('dialogTemplate') dialogTemplate!: TemplateRef<any>;
  searchQuery: string = '';
  isModalOpen = false; // To control modal visibility
  modalTitle = '';
  breadcrumbContent = '';
  gridItems = ['Option 1', 'Option 2', 'Option 3', 'Option 4'];
  sideNavContent:SideNavItem[]=[
    {title:'Dashboard',link:'alumni/AlumniAdminDashboard', icon:'dashboard'},
    {title:'Message Board',link:'MB/Compose',icon:'message'},
    {title:'Photo Gallery',link:'PhotoGallery/PhotoGallery',icon:'photogallery'},
    {title:'Alumni',link:'Alumni/Alumni',icon:'group'},
  ]
 
    constructor(private dialog: MatDialog) {}
  
    openModal(option: any): void {
      this.modalTitle = option.title;
      this.breadcrumbContent = `You selected: ${option.title}`;
      this.isModalOpen = true;
    }
  
    closeModal(): void {
      this.isModalOpen = false;
    }
  
   

    logout(): void {
      localStorage.removeItem('access_token');  
      window.location.href = '/login';  
    }

    

  onSearch(): void {
    if (this.searchQuery.trim()) {
      console.log('Searching for:', this.searchQuery);
      // Add your search logic here (e.g., API call or filtering data)
    } else {
      console.warn('Search query is empty');
    }
  }
}
