import { Component, OnInit ,Renderer2, ViewChild} from '@angular/core';
import { HostListener } from "@angular/core";
import { NgxSpinnerService } from 'ngx-spinner';
import { ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  showSecondWebsite: boolean = false;
  title = 'Eco';
  @ViewChild('sliderMenu') sliderMenu: ElementRef<any> | undefined;
  private mouseOverMenu = false;
  public height: string | undefined;
  public width: string | undefined;
  imageUrl = 'https://img.icons8.com/ios-glyphs/30/FFFFFF/moon-symbol.png';
  // imageUrl1 = 'https://img.icons8.com/ios-glyphs/30/FFFFFF/sun--v1.png';
  imageUrl4 = 'https://img.icons8.com/external-inkubators-detailed-outline-inkubators/25/FFFFFF/external-full-screen-arrows-inkubators-detailed-outline-inkubators.png';
  imageUrl5 = 'https://img.icons8.com/external-inkubators-detailed-outline-inkubators/25/FFFFFF/external-exit-full-screen-arrows-inkubators-detailed-outline-inkubators.png';
  home="https://img.icons8.com/external-inkubators-glyph-inkubators/25/FFFFFF/external-home-ecommerce-user-interface-inkubators-glyph-inkubators.png";

  public darkmode:any=false;
  public getScreenWidth: any;
  public getScreenHeight: any;

  windowSize: { width: number; height: number; } | undefined;
  currentImageIndex = 0;
  scrHeight:any;
  scrWidth:any;
  public screenWidth: any;
  public screenHeight: any;
  elem:any=document.documentElement;
  showOptions: boolean = false;

  constructor(private spinner: NgxSpinnerService,
    private routes:Router,private http:HttpClient) {
        this.spinner.show();
        setTimeout(() => {
          this.spinner.hide();
        }, 3000); // Change the duration as per your requirement
      // }

  };
  ngOnInit(): void {


    const vh = window.innerHeight;
    const vw = window.innerWidth;
    // Calculate the height and width based on the viewport size
    this.height = `${vh * 0.6}px`;
    this.width = `${vw * 0.8}px`;

    this.screenWidth = window.innerWidth;
    this.screenHeight = window.innerHeight;
  };
  buttonchange1(){
    if (this.elem.requestFullscreen) {
      this.elem.requestFullscreen();
      this.buttonchange2();
    }

  };
  buttonchange2(){
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  };
  @HostListener('window:resize', ['$event'])
  onResize(event:any) {
    this.screenWidth = window.innerWidth;
    this.screenHeight = window.innerHeight;
  };
  buttonchange(){
    if (this.imageUrl === 'https://img.icons8.com/ios-glyphs/30/FFFFFF/moon-symbol.png') {
      this.imageUrl = 'https://img.icons8.com/ios-glyphs/30/FFFFFF/sun--v1.png';
    } else {
      this.imageUrl = 'https://img.icons8.com/ios-glyphs/30/FFFFFF/moon-symbol.png';
    }
    this.darkmode=!this.darkmode
    document.documentElement.setAttribute('data-theme',this.darkmode? "dark":"light")
  };
  buttonchange3(){
    this.routes.navigateByUrl('/Home')
  };
  map(){
    this.routes.navigateByUrl('/Home')
  };
  // openWebsite(): void {
  //   const url = 'http://tiruppur.water.live/'; // Replace with the URL of the website you want to open
  //   window.open(url, '_blank'); // Opens the website in a new tab
  // }

  openWebsite() {
    this.routes.navigateByUrl('/First'); // Redirect to FirstComponent
  }
  
 
  dashboard(){
    this.routes.navigateByUrl('/Dashboard')
  }
  isMainRouteActive(): boolean {
    return this.routes.isActive('/main', false);
  }
  isMainRouteActive1(): boolean {
    return this.routes.isActive('/Dashboard', false);
  }
  isMainRouteActive2(): boolean {
    return this.routes.isActive('/Dashboard1', false);
  }
  // isMainRouteActive4(): boolean {
  //   return this.routes.isActive('/Pressure1', false);
  // }
  isMainRouteActive4(): boolean {
    for (let i = 1; i <= 50; i++) {
        if (this.routes.isActive('/Pressure' + i.toString(), false)) {
            return true;
        }
    }
    return false;
}

  isMainRouteActive3(): boolean{
    return this.routes.isActive('/LogIn', false);
  }
  toggleOptions() {
    this.showOptions = !this.showOptions;
  }
  // logout(){
  //   let usertype =sessionStorage.getItem('useritem');
  //   // console.log(usertype);
  //     if(usertype){
  //     sessionStorage.removeItem('useritem');
  //     this.routes.navigateByUrl('/LogIn');
  //   }
  //   else{ 
  //     // console.log(usertype);
  //   }
  // }

  logout() {
    // Clear your website's session
    sessionStorage.clear();
  
    // Optionally log out from the client website
    const accessKey = sessionStorage.getItem('clientAccessKey');
    if (accessKey) {
      this.logoutFromClientWebsite(accessKey);
    }
  
    // Redirect to login page
    this.routes.navigateByUrl('/login');
  }
  
  logoutFromClientWebsite(accessKey: string) {
    const payload = { access_key: accessKey };
  
    this.http.post('https://tiruppur.water.live/api/index.php?action=logout', payload).subscribe(
      (response: any) => {
        if (response.error === 0) {
          console.log('Logged out from client website:', response);
        } else {
          console.error('Client website logout failed:', response.message);
        }
      },
      (error) => {
        console.error('Error logging out from client website:', error);
      }
    );
  }
  
}
