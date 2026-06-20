import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor() {}

  // Example method to check authentication (replace with your logic)
  isAuthenticated(): boolean {
    const token = localStorage.getItem('authToken'); // Example using a token in localStorage
    return !!token; // Return true if token exists
  }
}
