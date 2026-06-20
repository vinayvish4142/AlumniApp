import { Routes } from '@angular/router';
import { LoginComponent } from './Pages/login/login.component';
import { RegisterComponent } from './Pages/register/register.component';
import { AlumniAdminDashboardComponent } from './Dashboard/alumni-admin-dashboard/alumni-admin-dashboard.component';
import { MessageBoardComponent } from './MessageBoard/message-board/message-board.component';
import { PhotoGalleryComponent } from './PhotoGallery/photo-gallery/photo-gallery.component';
import { AlumniComponent } from './Alumni/alumni/alumni.component';
import { AuthGuard } from './guards/authentication.guard';

export const routes: Routes = [
    {path:'',redirectTo:'login', pathMatch:'full'},
    {path:'login',component:LoginComponent},
    {path:'alumni/AlumniAdminDashboard',component:AlumniAdminDashboardComponent,
        canActivate:[AuthGuard]
    },
    {path:'MB/Compose',component:MessageBoardComponent,
        canActivate:[AuthGuard]
    },
    {path:'register',component:RegisterComponent
    },
    {path:'PhotoGallery/PhotoGallery',component:PhotoGalleryComponent,
        canActivate:[AuthGuard]
    },
    {path:'Alumni/Alumni',component:AlumniComponent,
        canActivate:[AuthGuard]
    }
];
