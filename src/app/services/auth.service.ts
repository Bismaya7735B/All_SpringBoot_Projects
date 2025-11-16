import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn:'root' })
export class AuthService {
  base = 'http://localhost:8080/auth';

  constructor(private http:HttpClient) {}

  login(data:any){ return this.http.post(`${this.base}/login`,data); }
  register(role:string,data:any){ return this.http.post(`${this.base}/register/${role}`,data); }

  saveToken(t:string){ localStorage.setItem('token',t); }
  getToken(){ return localStorage.getItem('token'); }

  logout(){
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  }

  saveRole(role:string){
    localStorage.setItem('role',role);
  }

  getRole():string | null{
    return localStorage.getItem('role');
  }

  isLogged(){ return !!localStorage.getItem('token'); }
}
