import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { JwtModule } from '@auth0/angular-jwt';

// Token getter function
export function tokenGetter() {
  return localStorage.getItem('access_token');
}

// Update appConfig with JwtModule
const appProviders = [
  provideHttpClient(withInterceptors([])), // Add HttpClient with interceptors if needed
  JwtModule.forRoot({
    config: {
      tokenGetter: tokenGetter,
      allowedDomains: ['localhost:5292'], // Update with your API domain
      // disallowedRoutes: ['http://localhost:5292/api/Registration/Login'], // Endpoints without tokens
    },
  }).providers!,
];

bootstrapApplication(AppComponent, {
  providers: [...appConfig.providers, ...appProviders],
})
  .catch((err) => console.error(err));
