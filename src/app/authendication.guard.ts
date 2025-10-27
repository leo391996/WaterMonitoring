import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import {  Router } from '@angular/router';
import Swal from 'sweetalert2';
@Injectable({
  providedIn: 'root'
})
export class AuthendicationGuard implements CanActivate {
  // canActivate(
  //   route: ActivatedRouteSnapshot,
  //   state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
  //   return true;
  // }
  constructor(
    private route:Router) { }
  canActivate():boolean{
    let usertype  =sessionStorage.getItem('useritem');
    if( ( usertype == 'maintenance')|| ( usertype == 'admin' ) || ( usertype == 'technician' )){
    return true;
    }
    else{
      Swal.fire("Entry Restricted Please Login") 
      this.route.navigateByUrl('/LogIn');
      return false;

    }      
  };
  
}
