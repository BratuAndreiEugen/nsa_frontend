import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment'

export interface LoginResponse {
  jwt: string;
  id: string;
  email: string;
  phoneNumber: string;
  fullName: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}`;

  login(credentials: any): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/access/login`, credentials).pipe(
      tap(res => {
        if (res.jwt) {
          localStorage.setItem('jwt', res.jwt);
        }
      })
    );
  }

  register(data: any): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/access/register`, data).pipe(
      tap(res => {
        if (res.jwt) {
          localStorage.setItem('jwt', res.jwt);
        }
      })
    );
  }

  getToken(): string | null {
    return localStorage.getItem('jwt');
  }

  logout() {
    localStorage.removeItem('jwt');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
