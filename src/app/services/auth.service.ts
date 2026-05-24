import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';

export interface RegisterRequest {
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  role?: string;
}

export interface LoginRequest {
  phoneNumber: string;
  password: string;
}

export interface AuthResponse {
  token?: string;
  Token?: string;
  accessToken?: string;
  access_token?: string;
  userName?: string;
  UserName?: string;
  username?: string;
  email?: string;
  phoneNumber?: string;
}

interface UserDto {
  phoneNumber: string;
  password: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  role?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'https://rentcar.stepprojects.ge/api/Users';

  private _isLoggedIn = new BehaviorSubject<boolean>(this.hasToken());
  isLoggedIn$ = this._isLoggedIn.asObservable();

  private _userName = new BehaviorSubject<string | null>(this.getStoredUserName());
  userName$ = this._userName.asObservable();

  constructor(private http: HttpClient) {}

  register(data: RegisterRequest): Observable<any> {
    const payload = this.toUserDto(data);
    return this.http.post(`${this.apiUrl}/register`, payload);
  }

  login(data: LoginRequest): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, data).pipe(
      tap((res) => {
        const token = res?.token || res?.Token || res?.accessToken || res?.access_token;
        if (token) {
          localStorage.setItem('auth_token', token);
        }

        const name =
          res?.userName || res?.UserName || res?.username || res?.phoneNumber || data.phoneNumber;
        localStorage.setItem('user_name', name);
        localStorage.setItem('user_phone', data.phoneNumber);
        this._isLoggedIn.next(true);
        this._userName.next(name);
      }),
    );
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_phone');
    this._isLoggedIn.next(false);
    this._userName.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  isLoggedIn(): boolean {
    return this.hasToken() || !!localStorage.getItem('user_phone');
  }

  private hasToken(): boolean {
    return !!localStorage.getItem('auth_token') || !!localStorage.getItem('user_phone');
  }

  private getStoredUserName(): string | null {
    return localStorage.getItem('user_name');
  }

  private toUserDto(data: RegisterRequest): UserDto {
    return {
      phoneNumber: data.phoneNumber,
      password: data.password,
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      role: data.role,
    };
  }
}
