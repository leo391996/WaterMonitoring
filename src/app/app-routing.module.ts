import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { DataComponent } from './data/data.component';
import { MainComponent } from './main/main.component';
import { Chart1Component } from './chart1/chart1.component';
import { Chart2Component } from './chart2/chart2.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { Dashboard1Component } from './dashboard1/dashboard1.component';
import { Pressure1Component } from './pressure1/pressure1.component';
import { Pressure2Component } from './pressure2/pressure2.component';
import { Pressure3Component } from './pressure3/pressure3.component';
import { Pressure4Component } from './pressure4/pressure4.component';
import { Pressure5Component } from './pressure5/pressure5.component';
import { Pressure6Component } from './pressure6/pressure6.component';
import { Pressure7Component } from './pressure7/pressure7.component';
import { Pressure8Component } from './pressure8/pressure8.component';
import { Pressure9Component } from './pressure9/pressure9.component';
import { Pressure10Component } from './pressure10/pressure10.component';
import { ReportComponent } from './report/report.component';
import { LoginComponent } from './login/login.component';
import { AuthendicationGuard } from './authendication.guard';
import { FirstComponent } from './first/first.component';
const routes: Routes = [
  {path:'main',component:MainComponent,canActivate: [AuthendicationGuard]},
  {path:'Chart1',component:Chart1Component,canActivate: [AuthendicationGuard] },
  {path:'Chart2',component:Chart2Component ,canActivate: [AuthendicationGuard]},
  {path:'Data',component:DataComponent ,canActivate: [AuthendicationGuard]},
  {path:'Zone30',component:DashboardComponent ,canActivate: [AuthendicationGuard]},
  {path:'Zone50',component:Dashboard1Component,canActivate: [AuthendicationGuard] },
  {path:'Pressure1',component:Pressure1Component ,canActivate: [AuthendicationGuard]},
  {path:'Pressure2',component:Pressure2Component ,canActivate: [AuthendicationGuard]},
  {path:'Pressure3',component:Pressure3Component,canActivate: [AuthendicationGuard] },
  {path:'Pressure4',component:Pressure4Component,canActivate: [AuthendicationGuard] },
  {path:'Pressure5',component:Pressure5Component,canActivate: [AuthendicationGuard] },
  {path:'Pressure6',component:Pressure6Component ,canActivate: [AuthendicationGuard]},
  {path:'Pressure7',component:Pressure7Component ,canActivate: [AuthendicationGuard]},
  {path:'Pressure8',component:Pressure8Component ,canActivate: [AuthendicationGuard]},
  {path:'Pressure9',component:Pressure9Component ,canActivate: [AuthendicationGuard]},
  {path:'Pressure10',component:Pressure10Component ,canActivate: [AuthendicationGuard]},

  {path:'Report',component:ReportComponent ,canActivate: [AuthendicationGuard]},
  
  {path:'First',component:FirstComponent,canActivate: [AuthendicationGuard]},
  // {path:'Report',component:ReportComponent },
  {path:'LogIn',component:LoginComponent},
  {path:'**',redirectTo:'LogIn',pathMatch:'full'}
  
];

// const routes: Routes = [
//   {path:'main',component:MainComponent,canActivate:[AuthendicationGuard]},
//   {path:'Chart1',component:Chart1Component },
//   {path:'Chart2',component:Chart2Component,canActivate:[AuthendicationGuard] },
//   {path:'Chart3',component:Chart3Component,canActivate:[AuthendicationGuard] },
//   {path:'Chart4',component:Chart4Component,canActivate:[AuthendicationGuard] },
//   {path:'Data',component:DataComponent,canActivate:[AuthendicationGuard] },
//   {path:'Dashboard',component:DashboardComponent ,canActivate:[AuthendicationGuard]},
//   {path:'Dashboard1',component:Dashboard1Component ,canActivate:[AuthendicationGuard]},
//   {path:'LogIn',component:LoginComponent },
//   {path:'**',redirectTo:'LogIn',pathMatch:'full'}
// ];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
