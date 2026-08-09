import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthResponse } from '../models/auth-response.model';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);


  login(email:string,password:string){

    return this.http.post<AuthResponse>(
      '/api/auth/login',
      {
        email,
        password
      }
    );

  }

}