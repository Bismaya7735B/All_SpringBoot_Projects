import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { PostListComponent } from './posts/post-list/post-list.component';
import { PostCreateComponent } from './posts/post-create/post-create.component';
import { UserListComponent } from './admin/user-list/user-list.component';
import { TokenInterceptor } from './interceptors/token.interceptor';

@NgModule({
  declarations:[
    AppComponent,
    LoginComponent,
    RegisterComponent,
    PostListComponent,
    PostCreateComponent,
    UserListComponent
  ],
  imports:[
    BrowserModule,
    FormsModule,
    HttpClientModule,
    RouterModule.forRoot([
      {path:'',redirectTo:'posts',pathMatch:'full'},
      {path:'login',component:LoginComponent},
      {path:'register',component:RegisterComponent},
      {path:'posts',component:PostListComponent},
      {path:'post/create',component:PostCreateComponent},
      {path:'admin/users',component:UserListComponent}
    ])
  ],
  providers:[
    {provide:HTTP_INTERCEPTORS,useClass:TokenInterceptor,multi:true}
  ],
  bootstrap:[AppComponent]
})
export class AppModule{}
