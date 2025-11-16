import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';

@Component({
  selector:'app-user-list',
  templateUrl:'./user-list.component.html'
})
export class UserListComponent implements OnInit{
  users:any=[];

  constructor(private userService:UserService){}

  ngOnInit(){
    this.userService.getUsers().subscribe((res:any)=>this.users=res);
  }

  delete(id:number){
    this.userService.deleteUser(id).subscribe(res=>alert('Deleted'));
  }
}
