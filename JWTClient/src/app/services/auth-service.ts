import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly API_URL: string = 'http://localhost:4300/api/auth';

  constructor(private http: HttpClient) { }

  public signup(username: string, password: string): Observable<{ message: string }> {
    const apiMethod = `${this.API_URL}/signup`;
    return this.http.post<{ message: string }>(apiMethod, { username, password });
  }

  // login-code-goes-here
}
