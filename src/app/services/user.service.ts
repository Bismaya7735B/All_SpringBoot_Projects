import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn:'root' })
export class UserService {
  base = 'http://localhost:8080/users';

  constructor(private http:HttpClient){}

  getUsers(){ return this.http.get(this.base); }
  deleteUser(id:number){ return this.http.delete(`${this.base}/${id}`); }
}
