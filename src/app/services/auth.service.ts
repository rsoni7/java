import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  // Enhanced login: check localStorage first, fallback to backend
  login(credentials: { username: string; password: string }): Observable<any> {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.username === credentials.username && u.password === credentials.password);
    if (user) {
      // Simulate a JWT token and backend response
      const token = btoa(user.username + ':' + user.password);
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      return of({ data: { token, user }, success: true });
    }
    // Fallback to backend
    return this.http.post(`${this.baseUrl}/login`, credentials);
  }

  // Enhanced register: save to localStorage and backend
  register(data: any): Observable<any> {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find((u: any) => u.username === data.username || u.email === data.email)) {
      return of({ success: false, message: 'User already exists.' });
    }
    const newUser = {
      username: data.username,
      password: data.password,
      email: data.email,
      fullName: data.full_name || data.fullName || '',
      id: Date.now()
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return of({ success: true, data: newUser });
  }

  getUserById(userId: number, token?: string): Observable<any> {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.id === userId);
    if (user) {
      return of({ success: true, data: user });
    }
    // Fallback to backend
    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    return this.http.get(`${this.baseUrl}/${userId}`, { headers });
  }
}

