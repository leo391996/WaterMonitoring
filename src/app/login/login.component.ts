import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import * as AWS from 'aws-sdk';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  public formvalue: any;
  public Name_lists: any;
  public Email_lists: any;
  public password_lists: any;
  public allvalues: any;

  public forms = new FormGroup({
    Emailaddress: new FormControl('', [Validators.required]),
    Password: new FormControl('', [Validators.required])
  });

  constructor(private rout: Router, private http: HttpClient) {}

  ngOnInit(): void {
    this.nodification();
  }

  nodification() {
    const s3 = new AWS.S3({
      accessKeyId: '',
      secretAccessKey: ''
    });

    const params = {
      Bucket: 'ecotesting',
      Key: 'Authentication.json'
    };

    s3.getObject(params, (err, data) => {
      if (data) {
        this.formvalue = data.Body?.toString('utf-8');
        const parsedData = JSON.parse(`[${this.formvalue?.replace(/}\s*{/g, '},{')}]`);

        this.allvalues = parsedData;
        this.Email_lists = parsedData.map((val: any) => val.Emailaddress);
        this.password_lists = parsedData.map((val: any) => val.Password);
        this.Name_lists = parsedData.map((val: any) => val.Name);
      } else {
       
      }
    });
  }

  validate() {
    const email = this.forms.value.Emailaddress;
    const password = this.forms.value.Password;

    const isEmailValid = this.Email_lists.includes(email);
    const isPasswordValid = this.password_lists.includes(password);
    const userDetails = this.allvalues.find((item: any) => item.Password === password);

    if (isEmailValid && isPasswordValid) {
      sessionStorage.setItem('useritem', userDetails?.Designation || 'employee');
      sessionStorage.setItem('userCredentials', JSON.stringify({ username: email, password }));
      this.loginToClientWebsite();
      this.forms.reset();
      this.rout.navigateByUrl('/main');
    } else {
      Swal.fire('Error', 'Please Enter Valid Details');
      this.forms.reset();
    }
  }

  loginToClientWebsite() {
    const payload = { userinfo: 'tiruppur', password: '12345' };

    this.http.post('https://tiruppur.water.live/api/index.php?action=login', payload).subscribe(
      (response: any) => {
        if (response.error === 0) {
          sessionStorage.setItem('clientAccessKey', response.result.access_key);
        } else {
 
        }
      },
      (error) => {
   
      }
    );
  }
}