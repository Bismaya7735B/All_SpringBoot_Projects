import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector:'app-register',
  templateUrl:'./register.component.html'
})
export class RegisterComponent{
  role='USER';
  form={username:'',email:'',password:''};

  constructor(private auth:AuthService){}

  register(){
    this.auth.register(this.role,this.form)
      .subscribe(res=>alert(res),err=>alert('Register Failed'));
  }
}
