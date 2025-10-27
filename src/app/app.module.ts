import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DataComponent } from './data/data.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatIconModule} from '@angular/material/icon';
import {MatListModule} from '@angular/material/list';
import { HighchartsChartModule } from 'highcharts-angular';
import { HttpClientModule } from '@angular/common/http';
import { NgApexchartsModule } from 'ng-apexcharts';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { NgxSpinnerModule } from 'ngx-spinner';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { MatMenuModule } from '@angular/material/menu';
import { ChartModule } from 'angular2-highcharts';
import { HighchartsStatic } from 'angular2-highcharts/dist/HighchartsService';
import { MainComponent } from './main/main.component';
import { Chart1Component } from './chart1/chart1.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DatePipe } from '@angular/common';
import { Chart2Component } from './chart2/chart2.component';
// import { SocketIoModule, SocketIoConfig } from 'ngx-socket-io';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Dashboard1Component } from './dashboard1/dashboard1.component';
import { LoginComponent } from './login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthendicationGuard } from './authendication.guard';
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
import { FirstComponent } from './first/first.component';

export function highchartsfactory() {
  const hc = require('highcharts');
  const hcm = require('highcharts/highcharts-more');
  const sg = require('highcharts/modules/solid-gauge');
  hcm(hc);
  sg(hc);
  return hc;
}
// const config: SocketIoConfig = { url: 'http://localhost:3000', options: {} };
@NgModule({
  declarations: [
    AppComponent,
    DataComponent,
    MainComponent,
    Chart1Component,
    DashboardComponent,
    Chart2Component,
    Dashboard1Component,
    LoginComponent,
    Pressure1Component,
    Pressure2Component,
    Pressure3Component,
    Pressure4Component,
    Pressure5Component,
    Pressure6Component,
    Pressure7Component,
    Pressure8Component,
    Pressure9Component,
    Pressure10Component,
    ReportComponent,
    FirstComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatSidenavModule,
    MatIconModule,
    MatListModule,
    HighchartsChartModule,
    HttpClientModule,
    NgApexchartsModule,
    LazyLoadImageModule,
    NgxSpinnerModule,
    MatProgressSpinnerModule,
    MatMenuModule,
    ChartModule,
    MatProgressBarModule,
    HighchartsChartModule,
    FormsModule, 
    ReactiveFormsModule
    // SocketIoModule.forRoot(config)

  ],

  providers: [
    DatePipe,
    AuthendicationGuard,
    {
     provide: HighchartsStatic,
     useFactory: highchartsfactory
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
