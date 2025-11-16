import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector:'app-login',
  templateUrl:'./login.component.html'
})
export class LoginComponent{
  form={username:'',password:''};

  constructor(private auth:AuthService, private router:Router){}

  login(){
    this.auth.login(this.form).subscribe((res:any)=>{
      const token = res.token;
      const payload = JSON.parse(atob(token.split('.')[1]));
      const role = payload.role;

      this.auth.saveToken(token);
      this.auth.saveRole(role);

      this.router.navigate(['/posts']);
    },err=>alert('Invalid Credentials'));
  }
}
