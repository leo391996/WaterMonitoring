import { HttpClient } from '@angular/common/http';
import { Component, Renderer2 } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-first',
  templateUrl: './first.component.html',
  styleUrls: ['./first.component.css']
})
export class FirstComponent {
  showSecondWebsite: boolean = false;

  constructor() {}

  ngOnInit() {
    this.openWebsite();
  }
  openWebsite() {
    this.showSecondWebsite = true;
  
    const iframe: HTMLIFrameElement | null = document.querySelector('iframe');
    if (iframe) {
      iframe.onload = () => {
        // Log credentials before sending them
        const username = sessionStorage.getItem('username');
        const password = sessionStorage.getItem('password');
        console.log('Sending credentials to iframe:', { username, password });
  
        // Wait for the iframe to notify the parent that it is ready
        window.addEventListener('message', (event) => {
          if (event.origin === 'https://tiruppur.water.live' && event.data === 'iframe-ready') {
            // Send credentials after iframe is ready
            const iframeWindow = iframe.contentWindow;
            if (iframeWindow) {
              console.log('Sending credentials to iframe window:', { username, password });
              iframeWindow.postMessage(
                {
                  username: username,
                  password: password,
                },
                'https://tiruppur.water.live' // Target iframe origin
              );
            }
          }
        });
      };
  
      // Notify iframe that parent is ready
      const iframeWindow = iframe.contentWindow;
      if (iframeWindow) {
        iframeWindow.postMessage('iframe-ready', 'https://tiruppur.water.live');
      }
    }
  }
  
}