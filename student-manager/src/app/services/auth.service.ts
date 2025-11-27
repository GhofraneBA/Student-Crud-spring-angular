import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080/api/auth';
  private tokenKey = 'jwtToken';

  constructor(private http: HttpClient) {}

  // LOGIN user
  login(credentials: { username: string; password: string }) {
    return this.http.post<{ token: string }>(`${this.apiUrl}/login`, credentials);
  }

  // REGISTER user
  register(user: { username: string; password: string }) {
    return this.http.post(`${this.apiUrl}/register`, user);
  }

  // SAVE token to localStorage
  saveToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  // GET token
  getToken() {
    return localStorage.getItem(this.tokenKey);
  }

  // CHECK if user is authenticated
  isAuthenticated(): boolean {
    return !!this.getToken(); // returns true if token exists
  }

  // LOGOUT user
  logout() {
    localStorage.removeItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem(this.tokenKey) !== null;
  }
}
