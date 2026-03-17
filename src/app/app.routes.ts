import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './layout/auth-layout/auth-layout.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { Login } from './features/login/login';
import { Register } from './features/register/register';
import { ForgotPassword } from './features/forgot-password/forgot-password';
import { Feed } from './features/feed/feed';
import { Profile } from './features/profile/profile';
import { Notification } from './features/notification/notification';
import { ChangePassword } from './features/change-password/change-password';
import { noop } from 'rxjs';
import { NotFound } from './features/not-found/not-found';
import { authGardGuard } from './core/auth/guards/auth-gard-guard';
import { gustGuard } from './core/auth/guards/gust-guard';
import { ViewComponent } from './features/view/view.component';

export const routes: Routes = [
    
        {path:'',redirectTo:'login',pathMatch:'full'
        },
    {
        path: '', component: AuthLayoutComponent,
        canActivate:[gustGuard]
        , children: [
        {path:'login',component:Login,title:'Login Page'},
        {path:'register',component:Register,title:'Register Page'},
        {path:'forget',component:ForgotPassword,title:'ForgotPassword Page'},
    ]},
    {
        path: '', component: MainLayoutComponent,
        canActivate: [authGardGuard],
        
        children: [
        {path:'feed',component:Feed,title:'Feed Page'},
        {path:'profile',component:Profile,title:'Profile Page'},
        {path:'notification',component:Notification,title:'Notification Page'},
        {path:'change',component:ChangePassword,title:'ChangePassword Page'},
        {path:'view/:id',component:ViewComponent,title:'view Page'},
    ]
    },
    {path:'**',component:NotFound,title:'NotFound Page'}
];
