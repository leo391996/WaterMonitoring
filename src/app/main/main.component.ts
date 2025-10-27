import { Component } from '@angular/core';
import { Router } from '@angular/router';
import * as L from 'leaflet';
import * as Highcharts from 'highcharts';
import HC_more from "highcharts/highcharts-more";
HC_more(Highcharts);
import { ViewChild, ElementRef } from '@angular/core';
import { Subscription } from 'rxjs';
import { AlldataService } from '../alldata.service';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.css']
})

export class MainComponent {

  @ViewChild('map') mapElement!: ElementRef;
  public isLoading = true;
  private marker1: L.Marker | null = null;
  private textOverlay1: L.Marker | null = null;

  private marker2: L.Marker | null = null;
  private textOverlay2: L.Marker | null = null;

  private marker3: L.Marker | null = null;
  private textOverlay3: L.Marker | null = null;

  private marker4: L.Marker | null = null;
  private textOverlay4: L.Marker | null = null;

  private marker5: L.Marker | null = null;
  private textOverlay5: L.Marker | null = null;

  private marker6: L.Marker | null = null;
  private textOverlay6: L.Marker | null = null;

  private marker7: L.Marker | null = null;
  private textOverlay7: L.Marker | null = null;

  private marker8: L.Marker | null = null;
  private textOverlay8: L.Marker | null = null;

  private marker9: L.Marker | null = null;
  private textOverlay9: L.Marker | null = null;

  private marker10: L.Marker | null = null;
  private textOverlay10: L.Marker | null = null;

  private marker11: L.Marker | null = null;
  private textOverlay11: L.Marker | null = null;

  private marker12: L.Marker | null = null;
  private textOverlay12: L.Marker | null = null;


  private marker13: L.Marker | null = null;
  private textOverlay13: L.Marker | null = null;

  private marker14: L.Marker | null = null;
  private textOverlay14: L.Marker | null = null;


  private marker15: L.Marker | null = null;
  private textOverlay15: L.Marker | null = null;

  private marker16: L.Marker | null = null;
  private textOverlay16: L.Marker | null = null;


  private marker17: L.Marker | null = null;
  private textOverlay17: L.Marker | null = null;

  private marker18: L.Marker | null = null;
  private textOverlay18: L.Marker | null = null;

  private marker19: L.Marker | null = null;
  private textOverlay19: L.Marker | null = null;

  private marker20: L.Marker | null = null;
  private textOverlay20: L.Marker | null = null;

  private marker21: L.Marker | null = null;
  private textOverlay21: L.Marker | null = null;

  private marker22: L.Marker | null = null;
  private textOverlay22: L.Marker | null = null;

  private marker23: L.Marker | null = null;
  private textOverlay23: L.Marker | null = null;

  private marker24: L.Marker | null = null;
  private textOverlay24: L.Marker | null = null;

  private marker25: L.Marker | null = null;
  private textOverlay25: L.Marker | null = null;

  private marker26: L.Marker | null = null;
  private textOverlay26: L.Marker | null = null;

  private marker27: L.Marker | null = null;
  private textOverlay27: L.Marker | null = null;

  private marker28: L.Marker | null = null;
  private textOverlay28: L.Marker | null = null;

  private marker29: L.Marker | null = null;
  private textOverlay29: L.Marker | null = null;

  private marker30: L.Marker | null = null;
  private textOverlay30: L.Marker | null = null;

  private marker31: L.Marker | null = null;
  private textOverlay31: L.Marker | null = null;

  private marker32: L.Marker | null = null;
  private textOverlay32: L.Marker | null = null;

  private marker33: L.Marker | null = null;
  private textOverlay33: L.Marker | null = null;

  private marker34: L.Marker | null = null;
  private textOverlay34: L.Marker | null = null;

  private marker35: L.Marker | null = null;
  private textOverlay35: L.Marker | null = null;

  private marker36: L.Marker | null = null;
  private textOverlay36: L.Marker | null = null;

  private marker37: L.Marker | null = null;
  private textOverlay37: L.Marker | null = null;

  private marker38: L.Marker | null = null;
  private textOverlay38: L.Marker | null = null;

  private marker39: L.Marker | null = null;
  private textOverlay39: L.Marker | null = null;

  private marker40: L.Marker | null = null;
  private textOverlay40: L.Marker | null = null;

  private marker41: L.Marker | null = null;
  private textOverlay41: L.Marker | null = null;

  private marker42: L.Marker | null = null;
  private textOverlay42: L.Marker | null = null;

  private marker43: L.Marker | null = null;
  private textOverlay43: L.Marker | null = null;

  private marker44: L.Marker | null = null;
  private textOverlay44: L.Marker | null = null;

  private marker45: L.Marker | null = null;
  private textOverlay45: L.Marker | null = null;

  private marker46: L.Marker | null = null;
  private textOverlay46: L.Marker | null = null;

  private marker47: L.Marker | null = null;
  private textOverlay47: L.Marker | null = null;

  private marker48: L.Marker | null = null;
  private textOverlay48: L.Marker | null = null;

  private marker49: L.Marker | null = null;
  private textOverlay49: L.Marker | null = null;

  private marker50: L.Marker | null = null;
  private textOverlay50: L.Marker | null = null;

  private marker51: L.Marker | null = null;
  private textOverlay51: L.Marker | null = null;

  private marker52: L.Marker | null = null;
  private textOverlay52: L.Marker | null = null;


  iconUrl1 = 'https://ecoprotectiontiruppur.s3.ap-south-1.amazonaws.com/red+map+pin+400x400.png'; //esr
  iconUrl2 = 'https://ecoprotectiontiruppur.s3.ap-south-1.amazonaws.com/green+map+pin+400x400+removebg.png'; //pressure
  iconUrl3 = 'https://ecoprotectiontiruppur.s3.ap-south-1.amazonaws.com/green+map+pin+400x400+removebg.png'; //dma entrypoint
  iconUrl4 = 'https://ecoprotectiontiruppur.s3.ap-south-1.amazonaws.com/blue_map_pin_400x400-removebg-preview.png'; //inside dma
  iconUrl5 = 'https://ecoprotectiontiruppur.s3.ap-south-1.amazonaws.com/tank.png';
  iconUrl6 = 'https://ecoprotectiontiruppur.s3.ap-south-1.amazonaws.com/red+map+pin+400x400.png'; //datalogger
  iconUrl7 = 'https://ecoprotectiontiruppur.s3.ap-south-1.amazonaws.com/blue_map_pin_400x400-removebg-preview.png';
  public map!: L.Map;

  zone50elsrdata: any;
  zone30elsrdata: any;

  zone50dmaentrypoint3data:any;
  zone50dmaentrypoint2data:any;
  zone50dmaentrypoint1data:any;

  zone30dmaentrypoint7data:any;
  zone30dmaentrypoint6data:any;
  zone30dmaentrypoint5data:any;
  zone30dmaentrypoint4data:any;
  zone30dmaentrypoint3data:any;
  zone30dmaentrypoint2data:any;
  zone30dmaentrypoint1data:any;

  zone50datalogger7data:any;
  zone50datalogger6data:any;
  zone50datalogger5data:any;
  zone50datalogger4data:any;
  zone50datalogger3data:any;
  zone50datalogger2data:any;
  zone50datalogger1data:any;

  zone30datalogger13data:any;
  zone30datalogger12data:any;
  zone30datalogger11data:any;
  zone30datalogger10data:any;
  zone30datalogger9data:any;
  zone30datalogger8data:any;
  zone30datalogger7data:any;
  zone30datalogger6data:any;
  zone30datalogger5data:any;
  zone30datalogger4data:any;
  zone30datalogger3data:any;
  zone30datalogger2data:any;
  zone30datalogger1data:any;

  zone50insidedma6data:any;
  zone50insidedma5data:any;
  zone50insidedma4data:any;
  zone50insidedma3data:any;
  zone50insidedma2data:any;
  zone50insidedma1data:any;

  zone30insidedma14data:any;
  zone30insidedma13data:any;
  zone30insidedma12data:any;
  zone30insidedma11data:any;
  zone30insidedma10data:any;
  zone30insidedma9data:any;
  zone30insidedma8data:any;
  zone30insidedma7data:any;
  zone30insidedma6data:any;
  zone30insidedma5data:any;
  zone30insidedma4data:any;
  zone30insidedma3data:any;
  zone30insidedma2data:any;
  zone30insidedma1data:any;

  private subscriptions: Subscription = new Subscription();
  constructor(public rout:Router,private dataService:  AlldataService) {
    this.dataService.initializeDataFetching();
   }

  ngOnInit(): void {

    const zone30EsrSubscription = this.dataService.zone30EsrData$.subscribe(
      updatedData => {
        this.zone30elsrdata = updatedData;
      }
    );

    const zone50EsrSubscription = this.dataService.zone50EsrData$.subscribe(
      updatedData => {
        this.zone50elsrdata = updatedData;

      }
    );


            // Subscription for Zone 30 DMA Entry Point 7 data
            const zone30Dma7Subscription = this.dataService.zone30DmaEntryPoint7Data$.subscribe(
              updatedData => {
                this.zone30dmaentrypoint7data = updatedData;
    
                // this.initMap(); // Perform actions specific to DMA data
              }
            );

        // Subscription for Zone 30 DMA Entry Point 6 data
        const zone30Dma6Subscription = this.dataService.zone30DmaEntryPoint6Data$.subscribe(
          updatedData => {
            this.zone30dmaentrypoint6data = updatedData;

            // this.initMap(); // Perform actions specific to DMA data
          }
        );


            // Subscription for Zone 30 DMA Entry Point 5 data
            const zone30Dma5Subscription = this.dataService.zone30DmaEntryPoint5Data$.subscribe(
              updatedData => {
                this.zone30dmaentrypoint5data = updatedData;
    
                // this.initMap(); // Perform actions specific to DMA data
              }
            );

        // Subscription for Zone 30 DMA Entry Point 4 data
        const zone30Dma4Subscription = this.dataService.zone30DmaEntryPoint4Data$.subscribe(
          updatedData => {
            this.zone30dmaentrypoint4data = updatedData;

            // this.initMap(); // Perform actions specific to DMA data
          }
        );


                // Subscription for Zone 30 DMA Entry Point 3 data
                const zone30Dma3Subscription = this.dataService.zone30DmaEntryPoint3Data$.subscribe(
                  updatedData => {
                    this.zone30dmaentrypoint3data = updatedData;
        
                    // this.initMap(); // Perform actions specific to DMA data
                  }
                );


                        // Subscription for Zone 30 DMA Entry Point 2 data
        const zone30Dma2Subscription = this.dataService.zone30DmaEntryPoint2Data$.subscribe(
          updatedData => {
            this.zone30dmaentrypoint2data = updatedData;

            // this.initMap(); // Perform actions specific to DMA data
          }
        );



                // Subscription for Zone 30 DMA Entry Point 1 data
                const zone30Dma1Subscription = this.dataService.zone30DmaEntryPoint1Data$.subscribe(
                  updatedData => {
                    this.zone30dmaentrypoint1data = updatedData;

                    // this.initMap(); // Perform actions specific to DMA data
                  }
                );


        // Subscription for Zone 50 DMA Entry Point 3 data
        const zone50Dma3Subscription = this.dataService.zone50DmaEntryPoint3Data$.subscribe(
          updatedData => {
            this.zone50dmaentrypoint3data = updatedData;

            // this.initMap(); // Perform actions specific to DMA data
          }
        );

        
        // Subscription for Zone 50 DMA Entry Point 3 data
        const zone50Dma2Subscription = this.dataService.zone50DmaEntryPoint2Data$.subscribe(
          updatedData => {
            this.zone50dmaentrypoint2data = updatedData;


            // this.initMap(); // Perform actions specific to DMA data
          }
        );
    
                // Subscription for Zone 50 DMA Entry Point 3 data
                const zone50Dma1Subscription = this.dataService.zone50DmaEntryPoint1Data$.subscribe(
                  updatedData => {
                    this.zone50dmaentrypoint1data = updatedData;
        

                    // this.initMap(); // Perform actions specific to DMA data
                  }
                );


                const zone30DataLogger13Subscription = this.dataService.zone30DataLogger13Data$.subscribe(
                  updatedData => {
                    this.zone30datalogger13data = updatedData;
                    // this.initMap(); // Perform actions specific to DMA data
                  }
                );  


                
                const zone30DataLogger12Subscription = this.dataService.zone30DataLogger12Data$.subscribe(
                  updatedData => {
                    this.zone30datalogger12data = updatedData;
                    // this.initMap(); // Perform actions specific to DMA data
                  }
                );  


                
                const zone30DataLogger11Subscription = this.dataService.zone30DataLogger11Data$.subscribe(
                  updatedData => {
                    this.zone30datalogger11data = updatedData;
                    // this.initMap(); // Perform actions specific to DMA data
                  }
                );  


                
                const zone30DataLogger10Subscription = this.dataService.zone30DataLogger10Data$.subscribe(
                  updatedData => {
                    this.zone30datalogger10data = updatedData;
                    // this.initMap(); // Perform actions specific to DMA data
                  }
                );  


                
                const zone30DataLogger9Subscription = this.dataService.zone30DataLogger9Data$.subscribe(
                  updatedData => {
                    this.zone30datalogger9data = updatedData;
                    // this.initMap(); // Perform actions specific to DMA data
                  }
                );  

                const zone30DataLogger8Subscription = this.dataService.zone30DataLogger8Data$.subscribe(
                  updatedData => {
                    this.zone30datalogger8data = updatedData;
                    // this.initMap(); // Perform actions specific to DMA data
                  }
                );  

                const zone30DataLogger7Subscription = this.dataService.zone30DataLogger7Data$.subscribe(
                  updatedData => {
                    this.zone30datalogger7data = updatedData;
                    // this.initMap(); // Perform actions specific to DMA data
                  }
                );  

                
                const zone30DataLogger6Subscription = this.dataService.zone30DataLogger6Data$.subscribe(
                  updatedData => {
                    this.zone30datalogger6data = updatedData;
                    // this.initMap(); // Perform actions specific to DMA data
                  }
                );  

                const zone30DataLogger5Subscription = this.dataService.zone30DataLogger5Data$.subscribe(
                  updatedData => {
                    this.zone30datalogger5data = updatedData;
                    // this.initMap(); // Perform actions specific to DMA data
                  }
                );  
                
                const zone30DataLogger4Subscription = this.dataService.zone30DataLogger4Data$.subscribe(
                  updatedData => {
                    this.zone30datalogger4data = updatedData;
                    // this.initMap(); // Perform actions specific to DMA data
                  }
                );  
                
                const zone30DataLogger3Subscription = this.dataService.zone30DataLogger3Data$.subscribe(
                  updatedData => {
                    this.zone30datalogger3data = updatedData;
                    // this.initMap(); // Perform actions specific to DMA data
                  }
                );  


                const zone30DataLogger2Subscription = this.dataService.zone30DataLogger2Data$.subscribe(
                  updatedData => {
                    this.zone30datalogger2data = updatedData;
                    // this.initMap(); // Perform actions specific to DMA data
                  }
                );  
            
                
                const zone30DataLogger1Subscription = this.dataService.zone30DataLogger1Data$.subscribe(
                  updatedData => {
                    this.zone30datalogger1data = updatedData;
                    // this.initMap(); // Perform actions specific to DMA data
                  }
                );  



                const zone50DataLogger7Subscription = this.dataService.zone50DataLogger7Data$.subscribe(
                  updatedData => {
                    this.zone50datalogger7data = updatedData;
                    // this.initMap(); // Perform actions specific to DMA data
                  }
                );  



        const zone50DataLogger6Subscription = this.dataService.zone50DataLogger6Data$.subscribe(
          updatedData => {
            this.zone50datalogger6data = updatedData;
            // this.initMap(); // Perform actions specific to DMA data
          }
        );
        const zone50DataLogger5Subscription = this.dataService.zone50DataLogger5Data$.subscribe(
          updatedData => {
            this.zone50datalogger5data = updatedData;
            // this.initMap(); // Perform actions specific to DMA data
          }
        );
        
        const zone50DataLogger4Subscription = this.dataService.zone50DataLogger4Data$.subscribe(
          updatedData => {
            this.zone50datalogger4data = updatedData;
            // this.initMap(); // Perform actions specific to DMA data
          }
        );

        const zone50DataLogger3Subscription = this.dataService.zone50DataLogger3Data$.subscribe(
          updatedData => {
            this.zone50datalogger3data = updatedData;
            // this.initMap(); // Perform actions specific to DMA data
          }
        );       

        const zone50DataLogger2Subscription = this.dataService.zone50DataLogger2Data$.subscribe(
          updatedData => {
            this.zone50datalogger2data = updatedData;
            // this.initMap(); // Perform actions specific to DMA data
          }
        );
        const zone50DataLogger1Subscription = this.dataService.zone50DataLogger1Data$.subscribe(
          updatedData => {
            this.zone50datalogger1data = updatedData;
            // this.initMap(); // Perform actions specific to DMA data
          }
        );

        const zone30insidedama13Subscription = this.dataService.zone30InsideDma13Data$.subscribe(
          updatedData => {
            this.zone30insidedma13data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );

        const zone30insidedama12Subscription = this.dataService.zone30InsideDma12Data$.subscribe(
          updatedData => {
            this.zone30insidedma12data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );



        const zone30insidedama11Subscription = this.dataService.zone30InsideDma11Data$.subscribe(
          updatedData => {
            this.zone30insidedma11data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );

        const zone30insidedama10Subscription = this.dataService.zone30InsideDma10Data$.subscribe(
          updatedData => {
            this.zone30insidedma10data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );

        const zone30insidedama9Subscription = this.dataService.zone30InsideDma9Data$.subscribe(
          updatedData => {
            this.zone30insidedma9data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );

        const zone30insidedama8Subscription = this.dataService.zone30InsideDma8Data$.subscribe(
          updatedData => {
            this.zone30insidedma8data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );


        const zone30insidedama7Subscription = this.dataService.zone30InsideDma7Data$.subscribe(
          updatedData => {
            this.zone30insidedma7data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );

        const zone30insidedama6Subscription = this.dataService.zone30InsideDma6Data$.subscribe(
          updatedData => {
            this.zone30insidedma6data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );

        const zone30insidedama5Subscription = this.dataService.zone30InsideDma5Data$.subscribe(
          updatedData => {
            this.zone30insidedma5data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );


        const zone30insidedama4Subscription = this.dataService.zone30InsideDma4Data$.subscribe(
          updatedData => {
            this.zone30insidedma4data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );


        const zone30insidedama3Subscription = this.dataService.zone30InsideDma3Data$.subscribe(
          updatedData => {
            this.zone30insidedma3data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );
        
        const zone30insidedama2Subscription = this.dataService.zone30InsideDma2Data$.subscribe(
          updatedData => {
            this.zone30insidedma2data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );
        
        const zone30insidedama1Subscription = this.dataService.zone30InsideDma1Data$.subscribe(
          updatedData => {
            this.zone30insidedma1data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );


        const zone50insidedama6Subscription = this.dataService.zone50InsideDma6Data$.subscribe(
          updatedData => {
            this.zone50insidedma6data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );
        const zone50insidedama5Subscription = this.dataService.zone50InsideDma5Data$.subscribe(
          updatedData => {
            this.zone50insidedma5data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );
        const zone50insidedama4Subscription = this.dataService.zone50InsideDma4Data$.subscribe(
          updatedData => {
            this.zone50insidedma4data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );



        const zone50insidedama3Subscription = this.dataService.zone50InsideDma3Data$.subscribe(
          updatedData => {
            this.zone50insidedma3data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );


        const zone50insidedama2Subscription = this.dataService.zone50InsideDma2Data$.subscribe(
          updatedData => {
            this.zone50insidedma2data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
            this.initMap(); 
          }
        );

        
        const zone50insidedama1Subscription = this.dataService.zone50InsideDma1Data$.subscribe(
          updatedData => {
            this.zone50insidedma1data = updatedData;
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );

  
    // Add subscriptions to the list
    this.subscriptions.add(zone30EsrSubscription);
    this.subscriptions.add(zone50EsrSubscription);
    this.subscriptions.add(zone30Dma7Subscription);
    this.subscriptions.add(zone30Dma6Subscription);
    this.subscriptions.add(zone30Dma5Subscription);
    this.subscriptions.add(zone30Dma4Subscription);
    this.subscriptions.add(zone30Dma3Subscription);
    this.subscriptions.add(zone30Dma2Subscription);
    this.subscriptions.add(zone30Dma1Subscription);
    this.subscriptions.add(zone50Dma3Subscription);
    this.subscriptions.add(zone50Dma2Subscription);
    this.subscriptions.add(zone50Dma1Subscription);
    this.subscriptions.add(zone30DataLogger1Subscription);
    this.subscriptions.add(zone30DataLogger2Subscription);
    this.subscriptions.add(zone30DataLogger3Subscription);
    this.subscriptions.add(zone30DataLogger4Subscription);
    this.subscriptions.add(zone30DataLogger5Subscription);
    this.subscriptions.add(zone30DataLogger6Subscription);
    this.subscriptions.add(zone30DataLogger7Subscription);
    this.subscriptions.add(zone30DataLogger8Subscription);
    this.subscriptions.add(zone30DataLogger9Subscription);
    this.subscriptions.add(zone30DataLogger10Subscription);
    this.subscriptions.add(zone30DataLogger11Subscription);
    this.subscriptions.add(zone30DataLogger12Subscription);
    this.subscriptions.add(zone30DataLogger13Subscription);
    this.subscriptions.add(zone50DataLogger7Subscription);
    this.subscriptions.add(zone50DataLogger6Subscription);
    this.subscriptions.add(zone50DataLogger5Subscription);
    this.subscriptions.add(zone50DataLogger4Subscription);
    this.subscriptions.add(zone50DataLogger3Subscription);
    this.subscriptions.add(zone50DataLogger2Subscription);
    this.subscriptions.add(zone50DataLogger1Subscription);
    this.subscriptions.add(zone30insidedama13Subscription);
    this.subscriptions.add(zone30insidedama12Subscription);
    this.subscriptions.add(zone30insidedama11Subscription);
    this.subscriptions.add(zone30insidedama10Subscription);
    this.subscriptions.add(zone30insidedama9Subscription);
    this.subscriptions.add(zone30insidedama8Subscription);
    this.subscriptions.add(zone30insidedama7Subscription);
    this.subscriptions.add(zone30insidedama6Subscription);
    this.subscriptions.add(zone30insidedama5Subscription);
    this.subscriptions.add(zone30insidedama4Subscription);
    this.subscriptions.add(zone30insidedama3Subscription);
    this.subscriptions.add(zone30insidedama2Subscription);
    this.subscriptions.add(zone30insidedama1Subscription);
    this.subscriptions.add(zone50insidedama6Subscription);
    this.subscriptions.add(zone50insidedama5Subscription);
    this.subscriptions.add(zone50insidedama4Subscription);
    this.subscriptions.add(zone50insidedama3Subscription);
    this.subscriptions.add(zone50insidedama2Subscription);
    this.subscriptions.add(zone50insidedama1Subscription);


  }

  ngOnDestroy() {
    // Unsubscribe from all subscriptions
    this.subscriptions.unsubscribe();
  }
  isMainRouteActive3(): boolean{
    return this.rout.isActive('/LogIn', false);
  }
  isMainRouteActive(): boolean {
    return this.rout.isActive('/main', false);
  }
  isMainRouteActive4(): boolean {
    for (let i = 1; i <= 50; i++) {
        if (this.rout.isActive('/main' + i.toString(), false)) {
            return true;
        }
    }
    return false;
}
isMainRouteActive1(): boolean {
  return this.rout.isActive('/Zone30', false);
}
isMainRouteActive2(): boolean {
  return this.rout.isActive('/Zone50', false);
}

private initMap(): void {
  // Initialize map if not initialized already
  if (!this.map) {
    this.map = L.map('map').setView([11.098194522235557, 77.35527371175407], 13);

    // Add base tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(this.map);
  }


// zone 30 location image 
  const customIcon2 = L.icon({
    iconUrl: this.iconUrl2,
    iconSize: [20, 27],
    iconAnchor: [7, 30],
    popupAnchor: [0, -25]
  });

  // zone 50 location image 
  const customIcon4 = L.icon({
    iconUrl: this.iconUrl4,
    iconSize: [20, 27],
    iconAnchor: [-19, 20],
    popupAnchor: [0, -25],
  });
  // zone 30 Tank image 
  const customIcon5 = L.icon({
    iconUrl: this.iconUrl5,
    iconSize: [60, 60],
    iconAnchor: [-19, 20],
    popupAnchor: [0, -25]
  });

 // datalogger image 
  const customIcon6 = L.icon({
    iconUrl: this.iconUrl6,
    iconSize: [20, 27],
    iconAnchor: [-19, 20],
    popupAnchor: [0, -25]
  });

//insidedma image
  const customIcon7 = L.icon({
    iconUrl: this.iconUrl7,
    iconSize: [20, 27],
    iconAnchor: [-19, 20],
    popupAnchor: [0, -25]
  });


  

  // Zone 30 marker details
  const locationName1 = 'DMA1';
  const markerCoordinates1: any = [11.1143830, 77.3371202];

  // Remove existing marker and overlay if any
  if (this.marker1) {
    this.map.removeLayer(this.marker1);
  }
  if (this.textOverlay1) {
    this.map.removeLayer(this.textOverlay1);
  }

  // Create the primary marker
  this.marker1 = L.marker(markerCoordinates1, { icon: customIcon2 }).addTo(this.map);

  // Create text overlay for the marker
  this.textOverlay1 = L.marker(markerCoordinates1, {
    icon: L.divIcon({
      className: 'location-label',
      html: `
      `,
    }),
  }).addTo(this.map);

  // Create popup content
  const popupContent1 = `
      <div style="width: 17rem; height:13rem; overflow: auto;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr>
             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName1}</span></div>
              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint1data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint1data?.pressure} bar</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint1data?.ph}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint1data?.conductivity} µs</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint1data?.chlorine} ppm</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Flow</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint1data?.flow} m<sup>3</sup>/s</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Perday</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint1data?.perDay} m<sup>3</sup></td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Cumulative</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint1data?.cumulative} m<sup>3</sup></td></tr>
          </tbody>
        </table>
      </div>
  `;

  // Bind popup to the marker
  const popup1 = L.popup().setContent(popupContent1);
  if (this.marker1) {
    this.marker1.bindPopup(popup1);
  }

  // Zone 30 marker details
  const locationName2 = 'DMA2';
  const markerCoordinates2: any = [11.1120277, 77.3392875];

  // Remove existing marker and overlay if any
  if (this.marker2) {
    this.map.removeLayer(this.marker2);
  }
  if (this.textOverlay2) {
    this.map.removeLayer(this.textOverlay2);
  }

  // Create the primary marker
  this.marker2 = L.marker(markerCoordinates2, { icon: customIcon2 }).addTo(this.map);

  // Create text overlay for the marker
  this.textOverlay2 = L.marker(markerCoordinates2, {
    icon: L.divIcon({
      className: 'location-label',
      html: `

      `,
    }),
  }).addTo(this.map);

  // Create popup content
  const popupContent2 = `
      <div style="width: 17rem; height:13rem; overflow: auto;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr>
             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName2}</span></div>
              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint2data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint2data?.pressure} bar</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint2data?.ph}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint2data?.conductivity} µs</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint2data?.chlorine} ppm</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Flow</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint2data?.flow} m<sup>3</sup>/s</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Perday</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint2data?.perDay} m<sup>3</sup></td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Cumulative</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint2data?.cumulative} m<sup>3</sup></td></tr>
          </tbody>
        </table>
      </div>
  `;

  // Bind popup to the marker
  const popup2 = L.popup().setContent(popupContent2);
  if (this.marker2) {
    this.marker2.bindPopup(popup2);
  }

  // Zone 30 marker details
  const locationName3 = 'DMA3';
  const markerCoordinates3: any = [11.1161973, 77.3400576];

  // Remove existing marker and overlay if any
  if (this.marker3) {
    this.map.removeLayer(this.marker3);
  }
  if (this.textOverlay3) {
    this.map.removeLayer(this.textOverlay3);
  }

  // Create the primary marker
  this.marker3 = L.marker(markerCoordinates3, { icon: customIcon2 }).addTo(this.map);

  // Create text overlay for the marker
  this.textOverlay3 = L.marker(markerCoordinates3, {
    icon: L.divIcon({
      className: 'location-label',
      html: `

      `,
    }),
  }).addTo(this.map);

  // Create popup content
  const popupContent3 = `
      <div style="width: 17rem; height:13rem; overflow: auto;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr>
             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName3}</span></div>
              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint3data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint3data?.pressure} bar</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint3data?.ph}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint3data?.conductivity} µs</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint3data?.chlorine} ppm</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Flow</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint3data?.flow} m<sup>3</sup>/s</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Perday</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint3data?.perDay} m<sup>3</sup></td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Cumulative</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint3data?.cumulative} m<sup>3</sup></td></tr>
          </tbody>
        </table>
      </div>
  `;

  // Bind popup to the marker
  const popup3 = L.popup().setContent(popupContent3);
  if (this.marker3) {
    this.marker3.bindPopup(popup3);
  }



    // Zone 30 marker details
    const locationName4 = 'DMA4';
    const markerCoordinates4: any = [11.1211794, 77.3344283];
  
    // Remove existing marker and overlay if any
    if (this.marker4) {
      this.map.removeLayer(this.marker4);
    }
    if (this.textOverlay4) {
      this.map.removeLayer(this.textOverlay4);
    }
  
    // Create the primary marker
    this.marker4 = L.marker(markerCoordinates4, { icon: customIcon2 }).addTo(this.map);
  
    // Create text overlay for the marker
    this.textOverlay4 = L.marker(markerCoordinates4, {
      icon: L.divIcon({
        className: 'location-label',
        html: `

        `,
      }),
    }).addTo(this.map);
  
    // Create popup content
    const popupContent4 = `
      <div style="width: 17rem; height:13rem; overflow: auto;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr>
             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName4}</span></div>
              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint4data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint4data?.pressure} bar</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint4data?.ph}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint4data?.conductivity} µs</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint4data?.chlorine} ppm</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Flow</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint4data?.flow} m<sup>3</sup>/s</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Perday</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint4data?.perDay} m<sup>3</sup></td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Cumulative</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint4data?.cumulative} m<sup>3</sup></td></tr>
          </tbody>
        </table>
      </div>
    `;
  
    // Bind popup to the marker
    const popup4 = L.popup().setContent(popupContent4);
    if (this.marker4) {
      this.marker4.bindPopup(popup4);
    }


    // Zone 30 marker details
    const locationName5 = 'DMA5';
    const markerCoordinates5: any = [11.1192049, 77.3420937];
  
    // Remove existing marker and overlay if any
    if (this.marker5) {
      this.map.removeLayer(this.marker5);
    }
    if (this.textOverlay5) {
      this.map.removeLayer(this.textOverlay5);
    }
  
    // Create the primary marker
    this.marker5 = L.marker(markerCoordinates5, { icon: customIcon2 }).addTo(this.map);
  
    // Create text overlay for the marker
    this.textOverlay5 = L.marker(markerCoordinates5, {
      icon: L.divIcon({
        className: 'location-label',
        html: `

        `,
      }),
    }).addTo(this.map);
  
    // Create popup content
    const popupContent5 = `
      <div style="width: 17rem; height:13rem; overflow: auto;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr>
             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName5}</span></div>
              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint5data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint5data?.pressure} bar</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint5data?.ph}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint5data?.conductivity} µs</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint5data?.chlorine} ppm</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Flow</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint5data?.flow} m<sup>3</sup>/s</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Perday</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint5data?.perDay} m<sup>3</sup></td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Cumulative</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint5data?.cumulative} m<sup>3</sup></td></tr>
          </tbody>
        </table>
      </div>
    `;
  
    // Bind popup to the marker
    const popup5 = L.popup().setContent(popupContent5);
    if (this.marker5) {
      this.marker5.bindPopup(popup5);
    }


    // Zone 30 marker details
    const locationName6 = 'DMA6';
    const markerCoordinates6: any = [11.1206254, 77.3436062];
  
    // Remove existing marker and overlay if any
    if (this.marker6) {
      this.map.removeLayer(this.marker6);
    }
    if (this.textOverlay6) {
      this.map.removeLayer(this.textOverlay6);
    }
  
    // Create the primary marker
    this.marker6 = L.marker(markerCoordinates6, { icon: customIcon2 }).addTo(this.map);
  
    // Create text overlay for the marker
    this.textOverlay6 = L.marker(markerCoordinates6, {
      icon: L.divIcon({
        className: 'location-label',
        html: `

        `,
      }),
    }).addTo(this.map);
  
    // Create popup content
    const popupContent6 = `
      <div style="width: 17rem; height:13rem; overflow: auto;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr>
             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName6}</span></div>
              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint6data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint6data?.pressure} bar</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint6data?.ph}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint6data?.conductivity} µs</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint6data?.chlorine} ppm</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Flow</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint6data?.flow} m<sup>3</sup>/s</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Perday</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint6data?.perDay} m<sup>3</sup></td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Cumulative</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint6data?.cumulative} m<sup>3</sup></td></tr>
          </tbody>
        </table>
      </div>
    `;
  
    // Bind popup to the marker
    const popup6 = L.popup().setContent(popupContent6);
    if (this.marker6) {
      this.marker6.bindPopup(popup6);
    }


    // Zone 30 marker details
    const locationName7 = 'DMA7';
    const markerCoordinates7: any = [11.1219078, 77.3434583];
  
    // Remove existing marker and overlay if any
    if (this.marker7) {
      this.map.removeLayer(this.marker7);
    }
    if (this.textOverlay7) {
      this.map.removeLayer(this.textOverlay7);
    }
  
    // Create the primary marker
    this.marker7 = L.marker(markerCoordinates7, { icon: customIcon2 }).addTo(this.map);
  
    // Create text overlay for the marker
    this.textOverlay7 = L.marker(markerCoordinates7, {
      icon: L.divIcon({
        className: 'location-label',
        html: `

        `,
      }),
    }).addTo(this.map);
  
    // Create popup content
    const popupContent7 = `
      <div style="width: 17rem; height:13rem; overflow: auto;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr>
             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName7}</span></div>
              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint7data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint7data?.pressure} bar</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint7data?.ph}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint7data?.conductivity} µs</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint7data?.chlorine} ppm</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Flow</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint7data?.flow} m<sup>3</sup>/s</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Perday</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint7data?.perDay} m<sup>3</sup></td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Cumulative</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30dmaentrypoint7data?.cumulative} m<sup>3</sup></td></tr>
          </tbody>
        </table>
      </div>
    `;
  
    // Bind popup to the marker
    const popup7 = L.popup().setContent(popupContent7);
    if (this.marker7) {
      this.marker7.bindPopup(popup7);
    }


    // Zone 50 marker details
    const locationName8 = 'DMA1';
    const markerCoordinates8: any = [11.098194522235557, 77.35527371175407];
  
    // Remove existing marker and overlay if any
    if (this.marker8) {
      this.map.removeLayer(this.marker8);
    }
    if (this.textOverlay8) {
      this.map.removeLayer(this.textOverlay8);
    }
  
    // Create the primary marker
    this.marker8 = L.marker(markerCoordinates8, { icon: customIcon2 }).addTo(this.map);
  
    // Create text overlay for the marker
    this.textOverlay8 = L.marker(markerCoordinates8, {
      icon: L.divIcon({
        className: 'location-label',
        html: `

        `,
      }),
    }).addTo(this.map);
  
    // Create popup content
    const popupContent8 = `
      <div style="width: 17rem; height:13rem; overflow: auto;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr>
             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName8}</span></div>
              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint1data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint1data?.pressure} bar</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint1data?.ph}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint1data?.conductivity} µs</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint1data?.chlorine} ppm</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Flow</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint1data?.flow} m<sup>3</sup>/s</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Perday</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint1data?.perDay} m<sup>3</sup></td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Cumulative</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint1data?.cumulative} m<sup>3</sup></td></tr>
          </tbody>
        </table>
      </div>
    `;
  
    // Bind popup to the marker
    const popup8 = L.popup().setContent(popupContent8);
    if (this.marker8) {
      this.marker8.bindPopup(popup8);
    }


    // Zone 50 marker details
    const locationName9 = 'DMA2';
    const markerCoordinates9: any = [11.097471974150537, 77.35186522348165];
  
    // Remove existing marker and overlay if any
    if (this.marker9) {
      this.map.removeLayer(this.marker9);
    }
    if (this.textOverlay9) {
      this.map.removeLayer(this.textOverlay9);
    }
  
    // Create the primary marker
    this.marker9 = L.marker(markerCoordinates9, { icon: customIcon2 }).addTo(this.map);
  
    // Create text overlay for the marker
    this.textOverlay9 = L.marker(markerCoordinates9, {
      icon: L.divIcon({
        className: 'location-label',
        html: `

        `,
      }),
    }).addTo(this.map);
  
    // Create popup content
    const popupContent9 = `
      <div style="width: 17rem; height:13rem; overflow: auto;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr>
               <div style="font-weight: bold;"><span style="color: #00429C;">${locationName9}</span></div>
              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint2data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint2data?.pressure} bar</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint2data?.ph}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint2data?.conductivity} µs</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint2data?.chlorine} ppm</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Flow</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint2data?.flow} m<sup>3</sup>/s</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Perday</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint2data?.perDay} m<sup>3</sup></td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Cumulative</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint2data?.cumulative} m<sup>3</sup></td></tr>
          </tbody>
        </table>
      </div>
    `;

    // Bind popup to the marker
    const popup9 = L.popup().setContent(popupContent9);
    if (this.marker9) {
      this.marker9.bindPopup(popup9);
    }


    // Zone 50 marker details
    const locationName10 = 'DMA3';
    const markerCoordinates10: any = [11.095838127776815, 77.35045287843278];
  
    // Remove existing marker and overlay if any
    if (this.marker10) {
      this.map.removeLayer(this.marker10);
    }
    if (this.textOverlay10) {
      this.map.removeLayer(this.textOverlay10);
    }
  
    // Create the primary marker
    this.marker10 = L.marker(markerCoordinates10, { icon: customIcon2 }).addTo(this.map);
  
    // Create text overlay for the marker
    this.textOverlay10 = L.marker(markerCoordinates10, {
      icon: L.divIcon({
        className: 'location-label',
        html: `

        `,
      }),
    }).addTo(this.map);
  
    // Create popup content
    const popupContent10 = `
      <div style="width: 17rem; height:13rem; overflow: auto;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr>
             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName10}</span></div>
              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint3data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint3data?.pressure} bar</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint3data?.ph}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint3data?.conductivity} µs</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint3data?.chlorine} ppm</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Flow</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint3data?.flow} m<sup>3</sup>/s</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Perday</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint3data?.perDay} m<sup>3</sup></td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Cumulative</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50dmaentrypoint3data?.cumulative} m<sup>3</sup></td></tr>
          </tbody>
        </table>
      </div>
    `;
  
    // Bind popup to the marker
    const popup10 = L.popup().setContent(popupContent10);
    if (this.marker10) {
      this.marker10.bindPopup(popup10);
    }




    // esr Zone 30 marker details
    const locationName11 = 'ELSR Zone 30 ';
    const markerCoordinates11: any = [11.1144182, 77.3348226];
  
    // Remove existing marker and overlay if any
    if (this.marker11) {
      this.map.removeLayer(this.marker11);
    }
    if (this.textOverlay11) {
      this.map.removeLayer(this.textOverlay11);
    }
  
    // Create the primary marker
    this.marker11 = L.marker(markerCoordinates11, { icon: customIcon5 }).addTo(this.map);
  
    // Create text overlay for the marker
    this.textOverlay11 = L.marker(markerCoordinates11, {
      icon: L.divIcon({
        className: 'location-label',
        html: `

        `,
      }),
    }).addTo(this.map);
  
    // Create popup content
    const popupContent11 = `
      <div style="width: 17rem; height:14rem; overflow: auto;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr>
             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName11}</span></div>
              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30elsrdata?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30elsrdata?.pressure} bar</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30elsrdata?.ph}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30elsrdata?.conductivity} µs</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30elsrdata?.chlorine} ppm</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Turbidity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30elsrdata?.turbidity} NTU</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Flow</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30elsrdata?.flow} m<sup>3</sup>/s</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Perday</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30elsrdata?.perDay} m<sup>3</sup></td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Cumulative</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30elsrdata?.cumulative} m<sup>3</sup></td></tr>
          </tbody>
        </table>
      </div>
    `;
  
    // Bind popup to the marker
    const popup11 = L.popup().setContent(popupContent11);
    if (this.marker11) {
      this.marker11.bindPopup(popup11);
    }

    // elsr Zone 50 marker details
    const locationName12 = 'ELSR Zone 50 ';
    const markerCoordinates12: any = [11.09693479853583, 77.34985693656105];
  
    // Remove existing marker and overlay if any
    if (this.marker12) {
      this.map.removeLayer(this.marker12);
    }
    if (this.textOverlay12) {
      this.map.removeLayer(this.textOverlay12);
    }
  
    // Create the primary marker
    this.marker12 = L.marker(markerCoordinates12, { icon: customIcon5 }).addTo(this.map);
  
    // Create text overlay for the marker
    this.textOverlay12 = L.marker(markerCoordinates12, {
      icon: L.divIcon({
        className: 'location-label',
        html: `

        `,
      }),
    }).addTo(this.map);
  
    // Create popup content
    const popupContent12 = `
      <div style="width: 17rem; height:14rem; overflow: auto;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr>
             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName12}</span></div>
              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50elsrdata?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50elsrdata?.pressure} bar</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50elsrdata?.ph}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50elsrdata?.conductivity} µs</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50elsrdata?.chlorine} ppm</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Turbidity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50elsrdata?.turbidity} NTU</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Flow</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50elsrdata?.flow} m<sup>3</sup>/s</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Perday</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50elsrdata?.perDay} m<sup>3</sup></td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Cumulative</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50elsrdata?.cumulative} m<sup>3</sup></td></tr>
          </tbody>
        </table>
      </div>
    `;
  
    // Bind popup to the marker
    const popup12 = L.popup().setContent(popupContent12);
    if (this.marker12) {
      this.marker12.bindPopup(popup12);
    }




    // datalogger 1 zone30  marker details
    const locationName13 = 'Pressure Transmitter 1';
    const markerCoordinates13: any = [11.11428456128998, 77.33714565439283];
  
    // Remove existing marker and overlay if any
    if (this.marker13) {
      this.map.removeLayer(this.marker13);
    }
    if (this.textOverlay13) {
      this.map.removeLayer(this.textOverlay13);
    }
  
    // Create the primary marker
    this.marker13 = L.marker(markerCoordinates13, { icon: customIcon6 }).addTo(this.map);
  
    // Create text overlay for the marker
    this.textOverlay13 = L.marker(markerCoordinates13, {
      icon: L.divIcon({
        className: 'location-label',
        html: `

        `,
      }),
    }).addTo(this.map);
  
    // Create popup content
    const popupContent13 = `
                                      <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName13}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger1data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger1data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
    `;
  
    // Bind popup to the marker
    const popup13 = L.popup().setContent(popupContent13);
    if (this.marker13) {
      this.marker13.bindPopup(popup13);
    }


    // datalogger 2 zone30  marker details
    const locationName14 = 'Pressure Transmitter 2';
    const markerCoordinates14: any = [11.116116507683135, 77.33695118489078];
  
    // Remove existing marker and overlay if any
    if (this.marker14) {
      this.map.removeLayer(this.marker14);
    }
    if (this.textOverlay14) {
      this.map.removeLayer(this.textOverlay14);
    }
  
    // Create the primary marker
    this.marker14 = L.marker(markerCoordinates14, { icon: customIcon6 }).addTo(this.map);
  
    // Create text overlay for the marker
    this.textOverlay14 = L.marker(markerCoordinates14, {
      icon: L.divIcon({
        className: 'location-label',
        html: `

        `,
      }),
    }).addTo(this.map);
  
    // Create popup content
    const popupContent14 = `
                                      <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName14}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger2data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger2data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
    `;
  
    // Bind popup to the marker
    const popup14 = L.popup().setContent(popupContent14);
    if (this.marker14) {
      this.marker14.bindPopup(popup14);
    }

    // datalogger 3 zone30  marker details
    const locationName15 = 'Pressure Transmitter 3';
    const markerCoordinates15: any = [11.1116421, 77.3400167];
  
    // Remove existing marker and overlay if any
    if (this.marker15) {
      this.map.removeLayer(this.marker15);
    }
    if (this.textOverlay15) {
      this.map.removeLayer(this.textOverlay15);
    }
  
    // Create the primary marker
    this.marker15 = L.marker(markerCoordinates15, { icon: customIcon6 }).addTo(this.map);
  
    // Create text overlay for the marker
    this.textOverlay15 = L.marker(markerCoordinates15, {
      icon: L.divIcon({
        className: 'location-label',
        html: `

        `,
      }),
    }).addTo(this.map);
  
    // Create popup content
    const popupContent15 = `
                                      <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName15}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger3data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger3data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
    `;
  
    // Bind popup to the marker
    const popup15 = L.popup().setContent(popupContent15);
    if (this.marker15) {
      this.marker15.bindPopup(popup15);
    }


    // datalogger 4 zone30  marker details
    const locationName16 = 'Pressure Transmitter 4';
    const markerCoordinates16: any = [11.1124288, 77.3434090];
  
    // Remove existing marker and overlay if any
    if (this.marker16) {
      this.map.removeLayer(this.marker16);
    }
    if (this.textOverlay16) {
      this.map.removeLayer(this.textOverlay16);
    }
  
    // Create the primary marker
    this.marker16 = L.marker(markerCoordinates16, { icon: customIcon6 }).addTo(this.map);
  
    // Create text overlay for the marker
    this.textOverlay16 = L.marker(markerCoordinates16, {
      icon: L.divIcon({
        className: 'location-label',
        html: `

        `,
      }),
    }).addTo(this.map);
  
    // Create popup content
    const popupContent16 = `
                                      <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName16}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger4data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger4data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
    `;
  
    // Bind popup to the marker
    const popup16 = L.popup().setContent(popupContent16);
    if (this.marker16) {
      this.marker16.bindPopup(popup16);
    }



   // datalogger 5 zone30  marker details
   const locationName17 = 'Pressure Transmitter 5';
   const markerCoordinates17: any = [11.114068840010395, 77.33999437205222];
 
   // Remove existing marker and overlay if any
   if (this.marker17) {
     this.map.removeLayer(this.marker17);
   }
   if (this.textOverlay17) {
     this.map.removeLayer(this.textOverlay17);
   }
 
   // Create the primary marker
   this.marker17 = L.marker(markerCoordinates17, { icon: customIcon6 }).addTo(this.map);
 
   // Create text overlay for the marker
   this.textOverlay17 = L.marker(markerCoordinates17, {
     icon: L.divIcon({
       className: 'location-label',
       html: `

       `,
     }),
   }).addTo(this.map);
 
   // Create popup content
   const popupContent17 = `
                               <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName17}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger5data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger5data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
   `;
 
   // Bind popup to the marker
   const popup17 = L.popup().setContent(popupContent17);
   if (this.marker17) {
     this.marker17.bindPopup(popup17);
   }


      // datalogger 6 zone30  marker details(14)
      const locationName18 = 'Pressure Transmitter 14';
      const markerCoordinates18: any = [11.1236899, 77.3464382];
    
      // Remove existing marker and overlay if any
      if (this.marker18) {
        this.map.removeLayer(this.marker18);
      }
      if (this.textOverlay18) {
        this.map.removeLayer(this.textOverlay18);
      }
    
      // Create the primary marker
      this.marker18 = L.marker(markerCoordinates18, { icon: customIcon6 }).addTo(this.map);
    
      // Create text overlay for the marker
      this.textOverlay18 = L.marker(markerCoordinates18, {
        icon: L.divIcon({
          className: 'location-label',
          html: `
   
          `,
        }),
      }).addTo(this.map);
    
      // Create popup content
      const popupContent18 = `
                               <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName18}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger6data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger6data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
      `;
    
      // Bind popup to the marker
      const popup18 = L.popup().setContent(popupContent18);
      if (this.marker18) {
        this.marker18.bindPopup(popup18);
      }
   
      // datalogger 7 zone30  marker details
      const locationName19 = 'Pressure Transmitter 7';
      const markerCoordinates19: any = [11.1217874, 77.3334795];
    
      // Remove existing marker and overlay if any
      if (this.marker19) {
        this.map.removeLayer(this.marker19);
      }
      if (this.textOverlay19) {
        this.map.removeLayer(this.textOverlay19);
      }
    
      // Create the primary marker
      this.marker19 = L.marker(markerCoordinates19, { icon: customIcon6 }).addTo(this.map);
    
      // Create text overlay for the marker
      this.textOverlay19 = L.marker(markerCoordinates19, {
        icon: L.divIcon({
          className: 'location-label',
          html: `
   
          `,
        }),
      }).addTo(this.map);
    
      // Create popup content
      const popupContent19 = `
                            <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName19}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger7data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger7data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
      `;
    
      // Bind popup to the marker
      const popup19 = L.popup().setContent(popupContent19);
      if (this.marker19) {
        this.marker19.bindPopup(popup19);
      }

      // datalogger 8 zone30  marker details
      const locationName20 = 'Pressure Transmitter 8';
      const markerCoordinates20: any = [11.1223246, 77.3390759];
    
      // Remove existing marker and overlay if any
      if (this.marker20) {
        this.map.removeLayer(this.marker20);
      }
      if (this.textOverlay20) {
        this.map.removeLayer(this.textOverlay20);
      }
    
      // Create the primary marker
      this.marker20 = L.marker(markerCoordinates20, { icon: customIcon6 }).addTo(this.map);
    
      // Create text overlay for the marker
      this.textOverlay20 = L.marker(markerCoordinates20, {
        icon: L.divIcon({
          className: 'location-label',
          html: `
   
          `,
        }),
      }).addTo(this.map);
    
      // Create popup content
      const popupContent20 = `
                                      <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName20}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger8data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger8data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
      `;
    
      // Bind popup to the marker
      const popup20 = L.popup().setContent(popupContent20);
      if (this.marker20) {
        this.marker20.bindPopup(popup20);
      }


      // datalogger 9 zone30  marker details
      const locationName21 = 'Pressure Transmitter 9';
      const markerCoordinates21: any = [11.1189177, 77.3421397];
    
      // Remove existing marker and overlay if any
      if (this.marker21) {
        this.map.removeLayer(this.marker21);
      }
      if (this.textOverlay21) {
        this.map.removeLayer(this.textOverlay21);
      }
    
      // Create the primary marker
      this.marker21 = L.marker(markerCoordinates21, { icon: customIcon6 }).addTo(this.map);
    
      // Create text overlay for the marker
      this.textOverlay21 = L.marker(markerCoordinates21, {
        icon: L.divIcon({
          className: 'location-label',
          html: `
   
          `,
        }),
      }).addTo(this.map);
    
      // Create popup content
      const popupContent21 = `
                                      <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName21}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger9data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger9data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
      `;
    
      // Bind popup to the marker
      const popup21 = L.popup().setContent(popupContent21);
      if (this.marker21) {
        this.marker21.bindPopup(popup21);
      }




      // datalogger 10 zone30  marker details
      const locationName22 = 'Pressure Transmitter 10';
      const markerCoordinates22: any = [11.1217380, 77.3410705];
    
      // Remove existing marker and overlay if any
      if (this.marker22) {
        this.map.removeLayer(this.marker22);
      }
      if (this.textOverlay22) {
        this.map.removeLayer(this.textOverlay22);
      }
    
      // Create the primary marker
      this.marker22 = L.marker(markerCoordinates22, { icon: customIcon6 }).addTo(this.map);
    
      // Create text overlay for the marker
      this.textOverlay22 = L.marker(markerCoordinates22, {
        icon: L.divIcon({
          className: 'location-label',
          html: `
   
          `,
        }),
      }).addTo(this.map);
    
      // Create popup content
      const popupContent22 = `
                                      <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName22}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger10data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger10data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
      `;
    
      // Bind popup to the marker
      const popup22 = L.popup().setContent(popupContent22);
      if (this.marker22) {
        this.marker22.bindPopup(popup22);
      }

            // datalogger 11 zone30  marker details
      const locationName23 = 'Pressure Transmitter 11';
      const markerCoordinates23: any = [11.1223095, 77.3444712];
    
      // Remove existing marker and overlay if any
      if (this.marker23) {
        this.map.removeLayer(this.marker23);
      }
      if (this.textOverlay23) {
        this.map.removeLayer(this.textOverlay23);
      }
    
      // Create the primary marker
      this.marker23 = L.marker(markerCoordinates23, { icon: customIcon6 }).addTo(this.map);
    
      // Create text overlay for the marker
      this.textOverlay23 = L.marker(markerCoordinates23, {
        icon: L.divIcon({
          className: 'location-label',
          html: `
   
          `,
        }),
      }).addTo(this.map);
    
      // Create popup content
      const popupContent23 = `
                                      <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName23}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger11data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger11data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
      `;
    
      // Bind popup to the marker
      const popup23 = L.popup().setContent(popupContent23);
      if (this.marker23) {
        this.marker23.bindPopup(popup23);
      }



            // datalogger 12 zone30  marker details
      const locationName24 = 'Pressure Transmitter 12';
      const markerCoordinates24: any = [11.1224240, 77.3461962];
    
      // Remove existing marker and overlay if any
      if (this.marker24) {
        this.map.removeLayer(this.marker24);
      }
      if (this.textOverlay24) {
        this.map.removeLayer(this.textOverlay24);
      }
    
      // Create the primary marker
      this.marker24 = L.marker(markerCoordinates24, { icon: customIcon6 }).addTo(this.map);
    
      // Create text overlay for the marker
      this.textOverlay24 = L.marker(markerCoordinates24, {
        icon: L.divIcon({
          className: 'location-label',
          html: `
   
          `,
        }),
      }).addTo(this.map);
    
      // Create popup content
      const popupContent24 = `
                                      <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName24}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger12data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger12data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
      `;
    
      // Bind popup to the marker
      const popup24 = L.popup().setContent(popupContent24);
      if (this.marker24) {
        this.marker24.bindPopup(popup24);
      }



                  // datalogger 13 zone30  marker details
                  const locationName25 = 'Pressure Transmitter 13';
                  const markerCoordinates25: any = [11.1228697, 77.3407798];
                
                  // Remove existing marker and overlay if any
                  if (this.marker25) {
                    this.map.removeLayer(this.marker25);
                  }
                  if (this.textOverlay25) {
                    this.map.removeLayer(this.textOverlay25);
                  }
                
                  // Create the primary marker
                  this.marker25 = L.marker(markerCoordinates25, { icon: customIcon6 }).addTo(this.map);
                
                  // Create text overlay for the marker
                  this.textOverlay25 = L.marker(markerCoordinates25, {
                    icon: L.divIcon({
                      className: 'location-label',
                      html: `
               
                      `,
                    }),
                  }).addTo(this.map);
                
                  // Create popup content
                  const popupContent25 = `
                                     <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName25}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger13data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30datalogger13data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
                  `;
                
                  // Bind popup to the marker
                  const popup25 = L.popup().setContent(popupContent25);
                  if (this.marker25) {
                    this.marker25.bindPopup(popup25);
                  }


                  // datalogger 14 zone50  marker details
                  const locationName26 = 'Pressure Transmitter 7';
                  const markerCoordinates26: any = [11.0936895, 77.3477830];
                
                  // Remove existing marker and overlay if any
                  if (this.marker26) {
                    this.map.removeLayer(this.marker26);
                  }
                  if (this.textOverlay26) {
                    this.map.removeLayer(this.textOverlay26);
                  }
                
                  // Create the primary marker
                  this.marker26 = L.marker(markerCoordinates26, { icon: customIcon6 }).addTo(this.map);
                
                  // Create text overlay for the marker
                  this.textOverlay26 = L.marker(markerCoordinates26, {
                    icon: L.divIcon({
                      className: 'location-label',
                      html: `
               
                      `,
                    }),
                  }).addTo(this.map);
                
                  // Create popup content
                  const popupContent26 = `
                    <div style="width: 17rem; height:5rem; overflow: auto;">
                      <table style="width: 100%; border-collapse: collapse;">
                        <thead>
                          <tr>
                           <div style="font-weight: bold;"><span style="color: #00429C;">${locationName26}</span></div>
                            <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                          </tr>
                        </thead>
                        <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50datalogger7data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50datalogger7data?.pressure} bar</td></tr>
                        </tbody>
                      </table>
                    </div>
                  `;
                
                  // Bind popup to the marker
                  const popup26 = L.popup().setContent(popupContent26);
                  if (this.marker26) {
                    this.marker26.bindPopup(popup26);
                  }


                                    // datalogger 15 zone50  marker details
                                    const locationName27 = 'Pressure Transmitter 1';
                                    const markerCoordinates27: any = [11.098355973347648, 77.35552401162049];
                                  
                                    // Remove existing marker and overlay if any
                                    if (this.marker27) {
                                      this.map.removeLayer(this.marker27);
                                    }
                                    if (this.textOverlay27) {
                                      this.map.removeLayer(this.textOverlay27);
                                    }
                                  
                                    // Create the primary marker
                                    this.marker27 = L.marker(markerCoordinates27, { icon: customIcon6 }).addTo(this.map);
                                  
                                    // Create text overlay for the marker
                                    this.textOverlay27 = L.marker(markerCoordinates27, {
                                      icon: L.divIcon({
                                        className: 'location-label',
                                        html: `
                                 
                                        `,
                                      }),
                                    }).addTo(this.map);
                                  
                                    // Create popup content
                                    const popupContent27 = `
                                      <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName27}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50datalogger1data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50datalogger1data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
                                    `;
                                  
                                    // Bind popup to the marker
                                    const popup27 = L.popup().setContent(popupContent27);
                                    if (this.marker27) {
                                      this.marker27.bindPopup(popup27);
                                    }



                                    // datalogger 16 zone50  marker details
                                    const locationName28 = 'Pressure Transmitter 2';
                                    const markerCoordinates28: any = [11.0996752, 77.3593092];
                                  
                                    // Remove existing marker and overlay if any
                                    if (this.marker28) {
                                      this.map.removeLayer(this.marker28);
                                    }
                                    if (this.textOverlay28) {
                                      this.map.removeLayer(this.textOverlay28);
                                    }
                                  
                                    // Create the primary marker
                                    this.marker28 = L.marker(markerCoordinates28, { icon: customIcon6 }).addTo(this.map);
                                  
                                    // Create text overlay for the marker
                                    this.textOverlay28 = L.marker(markerCoordinates28, {
                                      icon: L.divIcon({
                                        className: 'location-label',
                                        html: `
                                 
                                        `,
                                      }),
                                    }).addTo(this.map);
                                  
                                    // Create popup content
                                    const popupContent28 = `
                                      <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName28}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50datalogger2data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50datalogger2data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
                                    `;
                                  
                                    // Bind popup to the marker
                                    const popup28 = L.popup().setContent(popupContent28);
                                    if (this.marker28) {
                                      this.marker28.bindPopup(popup28);
                                    }

                                    // datalogger 17 zone50  marker details
                                    const locationName29 = 'Pressure Transmitter 3';
                                    // const markerCoordinates29: any = [11.098630185996496, 77.35294778915717];
                                    const markerCoordinates29: any = [11.098634924032178, 77.35285739212961];
                                  
                                    // Remove existing marker and overlay if any
                                    if (this.marker29) {
                                      this.map.removeLayer(this.marker29);
                                    }
                                    if (this.textOverlay29) {
                                      this.map.removeLayer(this.textOverlay29);
                                    }
                                  
                                    // Create the primary marker
                                    this.marker29 = L.marker(markerCoordinates29, { icon: customIcon6 }).addTo(this.map);
                                  
                                    // Create text overlay for the marker
                                    this.textOverlay29 = L.marker(markerCoordinates29, {
                                      icon: L.divIcon({
                                        className: 'location-label',
                                        html: `
                                 
                                        `,
                                      }),
                                    }).addTo(this.map);
                                  
                                    // Create popup content
                                    const popupContent29 = `
                                      <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName29}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50datalogger3data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50datalogger3data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
                                    `;
                                  
                                    // Bind popup to the marker
                                    const popup29 = L.popup().setContent(popupContent29);
                                    if (this.marker29) {
                                      this.marker29.bindPopup(popup29);
                                    }


                                    // datalogger 18 zone50  marker details
                                    const locationName30 = 'Pressure Transmitter 4';
                                    const markerCoordinates30: any = [11.1017696, 77.3542492];
                                  
                                    // Remove existing marker and overlay if any
                                    if (this.marker30) {
                                      this.map.removeLayer(this.marker30);
                                    }
                                    if (this.textOverlay30) {
                                      this.map.removeLayer(this.textOverlay30);
                                    }
                                  
                                    // Create the primary marker
                                    this.marker30 = L.marker(markerCoordinates30, { icon: customIcon6 }).addTo(this.map);
                                  
                                    // Create text overlay for the marker
                                    this.textOverlay30 = L.marker(markerCoordinates30, {
                                      icon: L.divIcon({
                                        className: 'location-label',
                                        html: `
                                 
                                        `,
                                      }),
                                    }).addTo(this.map);
                                  
                                    // Create popup content
                                    const popupContent30 = `
                                      <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName30}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50datalogger4data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50datalogger4data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
                                    `;
                                  
                                    // Bind popup to the marker
                                    const popup30 = L.popup().setContent(popupContent30);
                                    if (this.marker30) {
                                      this.marker30.bindPopup(popup30);
                                    }

                                    // datalogger 19 zone50  marker details
                                    const locationName31 = 'Pressure Transmitter 5';
                                    const markerCoordinates31: any = [11.0973040, 77.3512297];
                                  
                                    // Remove existing marker and overlay if any
                                    if (this.marker31) {
                                      this.map.removeLayer(this.marker31);
                                    }
                                    if (this.textOverlay31) {
                                      this.map.removeLayer(this.textOverlay31);
                                    }
                                  
                                    // Create the primary marker
                                    this.marker31 = L.marker(markerCoordinates31, { icon: customIcon6 }).addTo(this.map);
                                  
                                    // Create text overlay for the marker
                                    this.textOverlay31 = L.marker(markerCoordinates31, {
                                      icon: L.divIcon({
                                        className: 'location-label',
                                        html: `
                                 
                                        `,
                                      }),
                                    }).addTo(this.map);
                                  
                                    // Create popup content
                                    const popupContent31 = `
                                      <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName31}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50datalogger5data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50datalogger5data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
                                    `;
                                  
                                    // Bind popup to the marker
                                    const popup31 = L.popup().setContent(popupContent31);
                                    if (this.marker31) {
                                      this.marker31.bindPopup(popup31);
                                    }
                                    // datalogger 20 zone50  marker details
                                    const locationName32 = 'Pressure Transmitter 6';
                                    const markerCoordinates32: any = [11.09629434492132, 77.349545185323];
                                  
                                    // Remove existing marker and overlay if any
                                    if (this.marker32) {
                                      this.map.removeLayer(this.marker32);
                                    }
                                    if (this.textOverlay32) {
                                      this.map.removeLayer(this.textOverlay32);
                                    }
                                  
                                    // Create the primary marker
                                    this.marker32 = L.marker(markerCoordinates32, { icon: customIcon6 }).addTo(this.map);
                                  
                                    // Create text overlay for the marker
                                    this.textOverlay32 = L.marker(markerCoordinates32, {
                                      icon: L.divIcon({
                                        className: 'location-label',
                                        html: `
                                 
                                        `,
                                      }),
                                    }).addTo(this.map);
                                  
                                    // Create popup content
                                    const popupContent32 = `
                                      <div style="width: 17rem; height:5rem; overflow: auto;">
                                        <table style="width: 100%; border-collapse: collapse;">
                                          <thead>
                                            <tr>
                                             <div style="font-weight: bold;"><span style="color: #00429C;">${locationName32}</span></div>
                                              <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                            </tr>
                                          </thead>
                                          <tbody>
            <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50datalogger6data?.date}</td></tr>
            <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50datalogger6data?.pressure} bar</td></tr>
                                          </tbody>
                                        </table>
                                      </div>
                                    `;
                                  
                                    // Bind popup to the marker
                                    const popup32 = L.popup().setContent(popupContent32);
                                    if (this.marker32) {
                                      this.marker32.bindPopup(popup32);
                                    }




                                    // insidedma 1 zone30  marker details
                                    const locationName33 = 'InsideDMA 1';
                                    const markerCoordinates33: any = [11.1122899, 77.3376238];
                                  
                                    // Remove existing marker and overlay if any
                                    if (this.marker33) {
                                      this.map.removeLayer(this.marker33);
                                    }
                                    if (this.textOverlay33) {
                                      this.map.removeLayer(this.textOverlay33);
                                    }
                                  
                                    // Create the primary marker
                                    this.marker33 = L.marker(markerCoordinates33, { icon: customIcon7 }).addTo(this.map);
                                  
                                    // Create text overlay for the marker
                                    this.textOverlay33 = L.marker(markerCoordinates33, {
                                      icon: L.divIcon({
                                        className: 'location-label',
                                        html: `
                                 
                                        `,
                                      }),
                                    }).addTo(this.map);
                                  
                                    // Create popup content
                                    const popupContent33 = `
                                                   <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName33}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                              <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma1data?.date}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma1data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma1data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma1data?.chlorine} ppm</td></tr>
                                              </tbody>
                                            </table>
                                          </div>
                                    `;
                                  
                                    // Bind popup to the marker
                                    const popup33 = L.popup().setContent(popupContent33);
                                    if (this.marker33) {
                                      this.marker33.bindPopup(popup33);
                                    }


                                      // insidedma 2 zone30  marker details
                                      const locationName34 = 'InsideDMA 2';
                                      const markerCoordinates34: any = [11.1173642, 77.3384637];
                                    
                                      // Remove existing marker and overlay if any
                                      if (this.marker34) {
                                        this.map.removeLayer(this.marker34);
                                      }
                                      if (this.textOverlay34) {
                                        this.map.removeLayer(this.textOverlay34);
                                      }
                                    
                                      // Create the primary marker
                                      this.marker34 = L.marker(markerCoordinates34, { icon: customIcon7 }).addTo(this.map);
                                    
                                      // Create text overlay for the marker
                                      this.textOverlay34 = L.marker(markerCoordinates34, {
                                        icon: L.divIcon({
                                          className: 'location-label',
                                          html: `
                                   
                                          `,
                                        }),
                                      }).addTo(this.map);
                                    
                                      // Create popup content
                                      const popupContent34 = `
                                                   <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName34}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                              <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma2data?.date}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma2data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma2data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma2data?.chlorine} ppm</td></tr>
                                              </tbody>
                                            </table>
                                          </div>
                                      `;
                                    
                                      // Bind popup to the marker
                                      const popup34 = L.popup().setContent(popupContent34);
                                      if (this.marker34) {
                                        this.marker34.bindPopup(popup34);
                                      }                                  


                                       // insidedma 3 zone30  marker details
                                       const locationName35 = 'InsideDMA 3';
                                       const markerCoordinates35: any = [11.111425642591335, 77.34194636426136];
                                     
                                       // Remove existing marker and overlay if any
                                       if (this.marker35) {
                                         this.map.removeLayer(this.marker35);
                                       }
                                       if (this.textOverlay35) {
                                         this.map.removeLayer(this.textOverlay35);
                                       }
                                     
                                       // Create the primary marker
                                       this.marker35 = L.marker(markerCoordinates35, { icon: customIcon7 }).addTo(this.map);
                                     
                                       // Create text overlay for the marker
                                       this.textOverlay35 = L.marker(markerCoordinates35, {
                                         icon: L.divIcon({
                                           className: 'location-label',
                                           html: `
                                    
                                           `,
                                         }),
                                       }).addTo(this.map);
                                     
                                       // Create popup content
                                       const popupContent35 = `
                                                   <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName35}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                              <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma3data?.date}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma3data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma3data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma3data?.chlorine} ppm</td></tr>
                                              </tbody>
                                            </table>
                                          </div>
                                       `;
                                     
                                       // Bind popup to the marker
                                       const popup35 = L.popup().setContent(popupContent35);
                                       if (this.marker35) {
                                         this.marker35.bindPopup(popup35);
                                       }    
                                       
                                       

                                       // insidedma 4 zone30  marker details
                                       const locationName36 = 'InsideDMA 4';
                                       const markerCoordinates36: any = [11.1124498, 77.3465777];
                                     
                                       // Remove existing marker and overlay if any
                                       if (this.marker36) {
                                         this.map.removeLayer(this.marker36);
                                       }
                                       if (this.textOverlay36) {
                                         this.map.removeLayer(this.textOverlay36);
                                       }
                                     
                                       // Create the primary marker
                                       this.marker36 = L.marker(markerCoordinates36, { icon: customIcon7 }).addTo(this.map);
                                     
                                       // Create text overlay for the marker
                                       this.textOverlay36 = L.marker(markerCoordinates36, {
                                         icon: L.divIcon({
                                           className: 'location-label',
                                           html: `
                                    
                                           `,
                                         }),
                                       }).addTo(this.map);
                                     
                                       // Create popup content
                                       const popupContent36 = `
                                                           <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName36}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                              <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma4data?.date}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma4data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma4data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma4data?.chlorine} ppm</td></tr>
                                              </tbody>
                                            </table>
                                          </div>
                                       `;
                                     
                                       // Bind popup to the marker
                                       const popup36 = L.popup().setContent(popupContent36);
                                       if (this.marker36) {
                                         this.marker36.bindPopup(popup36);
                                       }      



                                       // insidedma 5 zone30  marker details
                                       const locationName37 = 'InsideDMA 5';
                                       const markerCoordinates37: any = [11.1131259, 77.3458173];
                                     
                                       // Remove existing marker and overlay if any
                                       if (this.marker37) {
                                         this.map.removeLayer(this.marker37);
                                       }
                                       if (this.textOverlay37) {
                                         this.map.removeLayer(this.textOverlay37);
                                       }
                                     
                                       // Create the primary marker
                                       this.marker37 = L.marker(markerCoordinates37, { icon: customIcon7 }).addTo(this.map);
                                     
                                       // Create text overlay for the marker
                                       this.textOverlay37 = L.marker(markerCoordinates37, {
                                         icon: L.divIcon({
                                           className: 'location-label',
                                           html: `
                                    
                                           `,
                                         }),
                                       }).addTo(this.map);
                                     
                                       // Create popup content
                                       const popupContent37 = `
                                                           <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName37}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                              <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma5data?.date}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma5data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma5data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma5data?.chlorine} ppm</td></tr>
                                              </tbody>
                                            </table>
                                          </div>
                                       `;
                                     
                                       // Bind popup to the marker
                                       const popup37 = L.popup().setContent(popupContent37);
                                       if (this.marker37) {
                                         this.marker37.bindPopup(popup37);
                                       } 


                                       // insidedma 6 zone30  marker details
                                       const locationName38 = 'InsideDMA 6';
                                       const markerCoordinates38: any = [11.1155166, 77.3448339];
                                     
                                       // Remove existing marker and overlay if any
                                       if (this.marker38) {
                                         this.map.removeLayer(this.marker38);
                                       }
                                       if (this.textOverlay38) {
                                         this.map.removeLayer(this.textOverlay38);
                                       }
                                     
                                       // Create the primary marker
                                       this.marker38 = L.marker(markerCoordinates38, { icon: customIcon7 }).addTo(this.map);
                                     
                                       // Create text overlay for the marker
                                       this.textOverlay38 = L.marker(markerCoordinates38, {
                                         icon: L.divIcon({
                                           className: 'location-label',
                                           html: `
                                    
                                           `,
                                         }),
                                       }).addTo(this.map);
                                     
                                       // Create popup content
                                       const popupContent38 = `
                                                           <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName38}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                              <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma6data?.date}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma6data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma6data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma6data?.chlorine} ppm</td></tr>
                                              </tbody>
                                            </table>
                                          </div>
                                       `;
                                     
                                       // Bind popup to the marker
                                       const popup38 = L.popup().setContent(popupContent38);
                                       if (this.marker38) {
                                         this.marker38.bindPopup(popup38);
                                       } 



                                        // insidedma 7 zone30  marker details
                                        const locationName39 = 'InsideDMA 7';
                                        const markerCoordinates39: any = [11.1197178, 77.3395269];
                                      
                                        // Remove existing marker and overlay if any
                                        if (this.marker39) {
                                          this.map.removeLayer(this.marker39);
                                        }
                                        if (this.textOverlay39) {
                                          this.map.removeLayer(this.textOverlay39);
                                        }
                                      
                                        // Create the primary marker
                                        this.marker39 = L.marker(markerCoordinates39, { icon: customIcon7 }).addTo(this.map);
                                      
                                        // Create text overlay for the marker
                                        this.textOverlay39 = L.marker(markerCoordinates39, {
                                          icon: L.divIcon({
                                            className: 'location-label',
                                            html: `
                                     
                                            `,
                                          }),
                                        }).addTo(this.map);
                                      
                                        // Create popup content
                                        const popupContent39 = `
                                                   <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName39}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                              <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma7data?.date}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma7data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma7data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma7data?.chlorine} ppm</td></tr>
                                              </tbody>
                                            </table>
                                          </div>
                                        `;
                                      
                                        // Bind popup to the marker
                                        const popup39 = L.popup().setContent(popupContent39);
                                        if (this.marker39) {
                                          this.marker39.bindPopup(popup39);
                                        }                                       




                                        // insidedma 8 zone30  marker details
                                        const locationName40 = 'InsideDMA 8';
                                        const markerCoordinates40: any = [11.1221558, 77.3401870];
                                      
                                        // Remove existing marker and overlay if any
                                        if (this.marker40) {
                                          this.map.removeLayer(this.marker40);
                                        }
                                        if (this.textOverlay40) {
                                          this.map.removeLayer(this.textOverlay40);
                                        }
                                      
                                        // Create the primary marker
                                        this.marker40 = L.marker(markerCoordinates40, { icon: customIcon7 }).addTo(this.map);
                                      
                                        // Create text overlay for the marker
                                        this.textOverlay40 = L.marker(markerCoordinates40, {
                                          icon: L.divIcon({
                                            className: 'location-label',
                                            html: `
                                     
                                            `,
                                          }),
                                        }).addTo(this.map);
                                      
                                        // Create popup content
                                        const popupContent40 = `
                                          <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName40}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                              <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma8data?.date}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma8data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma8data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma8data?.chlorine} ppm</td></tr>
                                              </tbody>
                                            </table>
                                          </div>
                                        `;
                                      
                                        // Bind popup to the marker
                                        const popup40 = L.popup().setContent(popupContent40);
                                        if (this.marker40) {
                                          this.marker40.bindPopup(popup40);
                                        }  
                                        
                                        
                                       // insidedma 9 zone30  marker details
                                       const locationName41 = 'InsideDMA 9';
                                       const markerCoordinates41: any = [11.119330376730563, 77.34274300711056];
                                     
                                       // Remove existing marker and overlay if any
                                       if (this.marker41) {
                                         this.map.removeLayer(this.marker41);
                                       }
                                       if (this.textOverlay41) {
                                         this.map.removeLayer(this.textOverlay41);
                                       }
                                     
                                       // Create the primary marker
                                       this.marker41 = L.marker(markerCoordinates41, { icon: customIcon7 }).addTo(this.map);
                                     
                                       // Create text overlay for the marker
                                       this.textOverlay41 = L.marker(markerCoordinates41, {
                                         icon: L.divIcon({
                                           className: 'location-label',
                                           html: `
                                    
                                           `,
                                         }),
                                       }).addTo(this.map);
                                     
                                       // Create popup content
                                       const popupContent41 = `
                                                           <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName41}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                              <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma9data?.date}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma9data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma9data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma9data?.chlorine} ppm</td></tr>
                                              </tbody>
                                            </table>
                                          </div>
                                       `;
                                     
                                       // Bind popup to the marker
                                       const popup41 = L.popup().setContent(popupContent41);
                                       if (this.marker41) {
                                         this.marker41.bindPopup(popup41);
                                       } 


                                       // insidedma 10 zone30  marker details
                                       const locationName42 = 'InsideDMA 10';
                                       const markerCoordinates42: any = [11.1185269, 77.3436850];
                                     
                                       // Remove existing marker and overlay if any
                                       if (this.marker42) {
                                         this.map.removeLayer(this.marker42);
                                       }
                                       if (this.textOverlay42) {
                                         this.map.removeLayer(this.textOverlay42);
                                       }
                                     
                                       // Create the primary marker
                                       this.marker42 = L.marker(markerCoordinates42, { icon: customIcon7 }).addTo(this.map);
                                     
                                       // Create text overlay for the marker
                                       this.textOverlay42 = L.marker(markerCoordinates42, {
                                         icon: L.divIcon({
                                           className: 'location-label',
                                           html: `
                                    
                                           `,
                                         }),
                                       }).addTo(this.map);
                                     
                                       // Create popup content
                                       const popupContent42 = `
                                                           <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName42}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                              <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma10data?.date}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma10data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma10data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma10data?.chlorine} ppm</td></tr>
                                              </tbody>
                                            </table>
                                          </div>
                                       `;
                                     
                                       // Bind popup to the marker
                                       const popup42 = L.popup().setContent(popupContent42);
                                       if (this.marker42) {
                                         this.marker42.bindPopup(popup42);
                                       } 



                                       // insidedma 11 zone30  marker details
                                       const locationName43 = 'InsideDMA 11';
                                       const markerCoordinates43: any = [11.1218216, 77.3436943];
                                     
                                       // Remove existing marker and overlay if any
                                       if (this.marker43) {
                                         this.map.removeLayer(this.marker43);
                                       }
                                       if (this.textOverlay43) {
                                         this.map.removeLayer(this.textOverlay43);
                                       }
                                     
                                       // Create the primary marker
                                       this.marker43 = L.marker(markerCoordinates43, { icon: customIcon7 }).addTo(this.map);
                                     
                                       // Create text overlay for the marker
                                       this.textOverlay43 = L.marker(markerCoordinates43, {
                                         icon: L.divIcon({
                                           className: 'location-label',
                                           html: `
                                    
                                           `,
                                         }),
                                       }).addTo(this.map);
                                     
                                       // Create popup content
                                       const popupContent43 = `
                                                           <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName43}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                              <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma11data?.date}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma11data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma11data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma11data?.chlorine} ppm</td></tr>
                                              </tbody>
                                            </table>
                                          </div>
                                       `;
                                     
                                       // Bind popup to the marker
                                       const popup43 = L.popup().setContent(popupContent43);
                                       if (this.marker43) {
                                         this.marker43.bindPopup(popup43);
                                       } 


                                       // insidedma 12 zone30  marker details
                                       const locationName44 = 'InsideDMA 12';
                                       const markerCoordinates44: any = [11.1192842, 77.3467863];
                                     
                                       // Remove existing marker and overlay if any
                                       if (this.marker44) {
                                         this.map.removeLayer(this.marker44);
                                       }
                                       if (this.textOverlay44) {
                                         this.map.removeLayer(this.textOverlay44);
                                       }
                                     
                                       // Create the primary marker
                                       this.marker44 = L.marker(markerCoordinates44, { icon: customIcon7 }).addTo(this.map);
                                     
                                       // Create text overlay for the marker
                                       this.textOverlay44 = L.marker(markerCoordinates44, {
                                         icon: L.divIcon({
                                           className: 'location-label',
                                           html: `
                                    
                                           `,
                                         }),
                                       }).addTo(this.map);
                                     
                                       // Create popup content
                                       const popupContent44 = `
                                                           <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName44}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                              <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma12data?.date}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma12data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma12data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma12data?.chlorine} ppm</td></tr>
                                              </tbody>
                                            </table>
                                          </div>
                                       `;
                                     
                                       // Bind popup to the marker
                                       const popup44 = L.popup().setContent(popupContent44);
                                       if (this.marker44) {
                                         this.marker44.bindPopup(popup44);
                                       } 



                                       // insidedma 13 zone30  marker details
                                       const locationName45 = 'InsideDMA 13';
                                       const markerCoordinates45: any = [11.12304905158023, 77.34365101863307];
                                     
                                       // Remove existing marker and overlay if any
                                       if (this.marker45) {
                                         this.map.removeLayer(this.marker45);
                                       }
                                       if (this.textOverlay45) {
                                         this.map.removeLayer(this.textOverlay45);
                                       }
                                     
                                       // Create the primary marker
                                       this.marker45 = L.marker(markerCoordinates45, { icon: customIcon7 }).addTo(this.map);
                                     
                                       // Create text overlay for the marker
                                       this.textOverlay45 = L.marker(markerCoordinates45, {
                                         icon: L.divIcon({
                                           className: 'location-label',
                                           html: `
                                    
                                           `,
                                         }),
                                       }).addTo(this.map);
                                     
                                       // Create popup content
                                       const popupContent45 = `
                                          <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName45}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                              <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma13data?.date}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma13data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma13data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma13data?.chlorine} ppm</td></tr>
                                              </tbody>
                                            </table>
                                          </div>
                                       `;
                                     
                                       // Bind popup to the marker
                                       const popup45 = L.popup().setContent(popupContent45);
                                       if (this.marker45) {
                                         this.marker45.bindPopup(popup45);
                                       } 


            //                            // insidedma 14 zone30  marker details
            //                            const locationName46 = 'InsideDMA 14';
            //                            const markerCoordinates46: any = [11.11479076760726, 77.33516978116086];
                                     
            //                            // Remove existing marker and overlay if any
            //                            if (this.marker46) {
            //                              this.map.removeLayer(this.marker46);
            //                            }
            //                            if (this.textOverlay46) {
            //                              this.map.removeLayer(this.textOverlay46);
            //                            }
                                     
            //                            // Create the primary marker
            //                            this.marker46 = L.marker(markerCoordinates46, { icon: customIcon7 }).addTo(this.map);
                                     
            //                            // Create text overlay for the marker
            //                            this.textOverlay46 = L.marker(markerCoordinates46, {
            //                              icon: L.divIcon({
            //                                className: 'location-label',
            //                                html: `
                                    
            //                                `,
            //                              }),
            //                            }).addTo(this.map);
                                     
            //                            // Create popup content
            //                            const popupContent46 = `
            //                               <div style="width: 17rem; height:10rem; overflow: auto;">
            //                                <table style="width: 100%; border-collapse: collapse;">
            //                                  <thead>
            //                                    <tr>
            //                                     <div style="font-weight: bold;"><span style="color: #00429C;">${locationName46}</span></div>
            //                                      <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
            //                                    </tr>
            //                                  </thead>
            //                                   <tbody>
            //  <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma14data?.date}</td></tr>
            //  <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma14data?.ph}</td></tr>
            //  <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma14data?.conductivity} µs</td></tr>
            //  <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone30insidedma14data?.chlorine} ppm</td></tr>
            //                                   </tbody>
            //                                 </table>
            //                               </div>
            //                            `;
                                     
            //                            // Bind popup to the marker
            //                            const popup46 = L.popup().setContent(popupContent46);
            //                            if (this.marker46) {
            //                              this.marker46.bindPopup(popup46);
            //                            } 



                                       // insidedma 15 zone50  marker details
                                       const locationName47 = 'InsideDMA 1';
                                       const markerCoordinates47: any = [11.098178822242714, 77.35506805871361];
                                     
                                       // Remove existing marker and overlay if any
                                       if (this.marker47) {
                                         this.map.removeLayer(this.marker47);
                                       }
                                       if (this.textOverlay47) {
                                         this.map.removeLayer(this.textOverlay47);
                                       }
                                     
                                       // Create the primary marker
                                       this.marker47 = L.marker(markerCoordinates47, { icon: customIcon7 }).addTo(this.map);
                                     
                                       // Create text overlay for the marker
                                       this.textOverlay47 = L.marker(markerCoordinates47, {
                                         icon: L.divIcon({
                                           className: 'location-label',
                                           html: `
                                    
                                           `,
                                         }),
                                       }).addTo(this.map);
                                     
                                       // Create popup content
                                       const popupContent47 = `
                                         <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName47}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                             <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma1data?.date}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma1data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma1data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma1data?.chlorine} ppm</td></tr>
                                             </tbody>
                                           </table>
                                         </div>
                                       `;
                                     
                                       // Bind popup to the marker
                                       const popup47 = L.popup().setContent(popupContent47);
                                       if (this.marker47) {
                                         this.marker47.bindPopup(popup47);
                                       } 


                                       // insidedma 16 zone50  marker details
                                       const locationName48 = 'InsideDMA 2';
                                       const markerCoordinates48: any = [11.0968408, 77.3558900];
                                     
                                       // Remove existing marker and overlay if any
                                       if (this.marker48) {
                                         this.map.removeLayer(this.marker48);
                                       }
                                       if (this.textOverlay48) {
                                         this.map.removeLayer(this.textOverlay48);
                                       }
                                     
                                       // Create the primary marker
                                       this.marker48 = L.marker(markerCoordinates48, { icon: customIcon7 }).addTo(this.map);
                                     
                                       // Create text overlay for the marker
                                       this.textOverlay48 = L.marker(markerCoordinates48, {
                                         icon: L.divIcon({
                                           className: 'location-label',
                                           html: `
                                    
                                           `,
                                         }),
                                       }).addTo(this.map);
                                     
                                       // Create popup content
                                       const popupContent48 = `
                                         <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName48}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                             <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma2data?.date}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma2data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma2data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma2data?.chlorine} ppm</td></tr>
                                             </tbody>
                                           </table>
                                         </div>
                                       `;
                                     
                                       // Bind popup to the marker
                                       const popup48 = L.popup().setContent(popupContent48);
                                       if (this.marker48) {
                                         this.marker48.bindPopup(popup48);
                                       } 

                                       // insidedma 17 zone50  marker details
                                       const locationName49 = 'InsideDMA 3';
                                       const markerCoordinates49: any = [11.100015,77.351683];
                                     
                                       // Remove existing marker and overlay if any
                                       if (this.marker49) {
                                         this.map.removeLayer(this.marker49);
                                       }
                                       if (this.textOverlay49) {
                                         this.map.removeLayer(this.textOverlay49);
                                       }
                                     
                                       // Create the primary marker
                                       this.marker49 = L.marker(markerCoordinates49, { icon: customIcon7 }).addTo(this.map);
                                     
                                       // Create text overlay for the marker
                                       this.textOverlay49 = L.marker(markerCoordinates49, {
                                         icon: L.divIcon({
                                           className: 'location-label',
                                           html: `
                                    
                                           `,
                                         }),
                                       }).addTo(this.map);
                                     
                                       // Create popup content
                                       const popupContent49 = `
                                         <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName49}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                             <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma3data?.date}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma3data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma3data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma3data?.chlorine} ppm</td></tr>
                                             </tbody>
                                           </table>
                                         </div>
                                       `;
                                     
                                       // Bind popup to the marker
                                       const popup49 = L.popup().setContent(popupContent49);
                                       if (this.marker49) {
                                         this.marker49.bindPopup(popup49);
                                       }


                                       // insidedma 18 zone50  marker details
                                       const locationName50 = 'InsideDMA 4';
                                       const markerCoordinates50: any = [11.101756,77.351524];
                                     
                                       // Remove existing marker and overlay if any
                                       if (this.marker50) {
                                         this.map.removeLayer(this.marker50);
                                       }
                                       if (this.textOverlay50) {
                                         this.map.removeLayer(this.textOverlay50);
                                       }
                                     
                                       // Create the primary marker
                                       this.marker50 = L.marker(markerCoordinates50, { icon: customIcon7 }).addTo(this.map);
                                     
                                       // Create text overlay for the marker
                                       this.textOverlay50 = L.marker(markerCoordinates50, {
                                         icon: L.divIcon({
                                           className: 'location-label',
                                           html: `
                                    
                                           `,
                                         }),
                                       }).addTo(this.map);
                                     
                                       // Create popup content
                                       const popupContent50 = `
                                         <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName50}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                             <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma4data?.date}</td></tr>

             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma4data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma4data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma4data?.chlorine} ppm</td></tr>
                                             </tbody>
                                           </table>
                                         </div>
                                       `;
                                     
                                       // Bind popup to the marker
                                       const popup50 = L.popup().setContent(popupContent50);
                                       if (this.marker50) {
                                         this.marker50.bindPopup(popup50);
                                       }



                                       // insidedma 19 zone50  marker details
                                       const locationName51 = 'InsideDMA 5';
                                       const markerCoordinates51: any = [11.09421322468343, 77.35254488199355];
                                     
                                       // Remove existing marker and overlay if any
                                       if (this.marker51) {
                                         this.map.removeLayer(this.marker51);
                                       }
                                       if (this.textOverlay51) {
                                         this.map.removeLayer(this.textOverlay51);
                                       }
                                     
                                       // Create the primary marker
                                       this.marker51 = L.marker(markerCoordinates51, { icon: customIcon7 }).addTo(this.map);
                                     
                                       // Create text overlay for the marker
                                       this.textOverlay51 = L.marker(markerCoordinates51, {
                                         icon: L.divIcon({
                                           className: 'location-label',
                                           html: `
                                    
                                           `,
                                         }),
                                       }).addTo(this.map);
                                     
                                       // Create popup content
                                       const popupContent51 = `
                                         <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName51}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                             <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma5data?.date}</td></tr>

             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma5data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma5data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma5data?.chlorine} ppm</td></tr>
                                             </tbody>
                                           </table>
                                         </div>
                                       `;
                                     
                                       // Bind popup to the marker
                                       const popup51 = L.popup().setContent(popupContent51);
                                       if (this.marker51) {
                                         this.marker51.bindPopup(popup51);
                                       }



                                       // insidedma 20 zone50  marker details
                                       const locationName52 = 'InsideDMA 6';
                                       const markerCoordinates52: any = [11.090973318354596, 77.34935260442454];
                                     
                                       // Remove existing marker and overlay if any
                                       if (this.marker52) {
                                         this.map.removeLayer(this.marker52);
                                       }
                                       if (this.textOverlay52) {
                                         this.map.removeLayer(this.textOverlay52);
                                       }
                                     
                                       // Create the primary marker
                                       this.marker52 = L.marker(markerCoordinates52, { icon: customIcon7 }).addTo(this.map);
                                     
                                       // Create text overlay for the marker
                                       this.textOverlay52 = L.marker(markerCoordinates52, {
                                         icon: L.divIcon({
                                           className: 'location-label',
                                           html: `
                                    
                                           `,
                                         }),
                                       }).addTo(this.map);
                                                 //  <tr><td style="color: black; border-bottom: 1px solid black;">Pressure</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma6data?.pressure} bar</td></tr>
                                       // Create popup content
                                       const popupContent52 = `
                                         <div style="width: 17rem; height:10rem; overflow: auto;">
                                           <table style="width: 100%; border-collapse: collapse;">
                                             <thead>
                                               <tr>
                                                <div style="font-weight: bold;"><span style="color: #00429C;">${locationName52}</span></div>
                                                 <th style="color: black; border-bottom: 1px solid black;"><b>Details</b></th>
                                               </tr>
                                             </thead>
                                             <tbody>
             <tr><td style="color: black; border-bottom: 1px solid black;">Last Updated on:</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma6data?.date}</td></tr>

             <tr><td style="color: black; border-bottom: 1px solid black;">pH</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma6data?.ph}</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Conductivity</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma6data?.conductivity} µs</td></tr>
             <tr><td style="color: black; border-bottom: 1px solid black;">Chlorine</td><td style="color: black; border-bottom: 1px solid black;">${this.zone50insidedma6data?.chlorine} ppm</td></tr>
                                             </tbody>
                                           </table>
                                         </div>
                                       `;
                                     
                                       // Bind popup to the marker
                                       const popup52 = L.popup().setContent(popupContent52);
                                       if (this.marker52) {
                                         this.marker52.bindPopup(popup52);
                                       }
      // Define a polygon with properly formatted coordinates
  const zoneCoordinates1: L.LatLngTuple[] = [
    [11.109540824388548, 77.33894267552452],
    [11.112667866114002, 77.33702881208087],
    [11.114057033202428, 77.33577200613881],
    [11.1138835655689, 77.33379697660601],
    [11.114830312681754, 77.33379321399492],
    [11.115561964062117, 77.33467832754552],
    [11.1211596228711, 77.33192704639477],
    [11.121327245074971, 77.332303346282],
    [11.121979913232929, 77.33235702321196],
    [11.121881748185201, 77.33399273345454],
    [11.122418298148645, 77.33575002771626],
    [11.122299105480604, 77.34054215859986],
    [11.125025824809383, 77.34091959361989],
    [11.124062026575938, 77.3471611333311],
    // [11.122737781270551, 77.34633866903935],
    // [11.12268981435084, 77.34629011428886],
    [11.122369013331115, 77.34708168989971],
    // [11.121516118098064, 77.34496597541155],
    [11.121615213131342, 77.34708584120756],
    [11.11934494977707, 77.34717826830284],
    [11.11759099560273, 77.34688280083282],
    [11.113994498014039, 77.34647931600192],
    [11.112688197434652, 77.34663500432602],
    [11.110758315279902, 77.34686388798025],

  ];

  const zonePolygon1 = L.polygon(zoneCoordinates1, {
    color: '#EFB82E', // Outline color
    weight: 2, // Outline weight
    fillColor: '#EFB82E', // Fill color
    fillOpacity: 0.10, // Fill opacity
    dashArray: '4 4' // Dotted line pattern (4 pixels dash, 4 pixels gap)
  }).addTo(this.map);




  // Optionally bind a popup to the polygon
  zonePolygon1.bindPopup('𝐙𝐎𝐍𝐄 - 𝟑𝟎');



  // Add a caption or label for the polygon
  const captionIcon1 = L.divIcon({
    className: 'polygon-caption',
    html: '<div class="caption-text" style="font-size: 16px; font-weight: bold; color: red;">Zone30</div>',
    iconSize: undefined // Let CSS handle the size
  });

  // Choose an appropriate position for the caption within the polygon
  const captionMarker1 = L.marker([11.11970091787315, 77.34072603913596], { icon: captionIcon1 }).addTo(this.map);

  // Zone 50 Polygon and Caption
  // const zoneCoordinates2: L.LatLngTuple[] = [
  //   [11.09099, 77.34710],
  //   [11.09197, 77.34733],
  //   [11.092148267987309, 77.3472053461007],
  //   [11.095890876685973, 77.34862706664317],
  //   [11.095852580934414, 77.34881236339962],
  //   [11.09704932745358,  77.34919496115256],



  //   // [11.097168370715945, 77.35098327348267],
  //   [11.096606304172727, 77.35119190038684],


  //   [11.096683134820811, 77.35154664267627],
  //   [11.097281593294497, 77.35160868848766],
  //   [11.097336101583975, 77.35185284076037],
  //   [11.097416469607152, 77.35182653436769],
  //   [11.09757968934134, 77.35204936551446],
  //   [11.0976468752479, 77.35203551118265],
  //   [11.097717072625297, 77.35174746345608],
  //   [11.09918326778947, 77.35149565592936],
  //   [11.099320931414937, 77.35203003259105],
  //   [11.100038585652728, 77.35192983589454],
  //   [11.100057023538412, 77.35131289157056],
  //   [11.101768831735788, 77.3511860429383],
  //   [11.102139551370243, 77.35593527551643],
  //   [11.10085858213965, 77.35621581380641],
  //   [11.101051135966172, 77.3578642729373],
  //   [ 11.100407323516368, 77.3581131112938],
  //   [ 11.099938577950352, 77.36016521932561],
  //   [ 11.098880512561292, 77.35926680218782],
  //   [ 11.095209572912458, 77.35745952499492],
  //   [ 11.095231407839647, 77.35682023767872],
  //   [ 11.09532523935769, 77.35602521646257],
  //   [ 11.095192912525583, 77.35305098861055],
  //   [ 11.094869788757828, 77.35278743628916],
  //   [ 11.092327198615056, 77.35310389922374],
  //   [ 11.092075430333306, 77.35281263100386],
  //   [ 11.09179353302458, 77.35153644501565],
  //   [ 11.091578897958053, 77.35126053408793],
  //   [ 11.090564423999162, 77.35110697121227],
  //   [ 11.0909430038961, 77.346993481983],
  // ];
  const zoneCoordinates2: L.LatLngTuple[] = [
    [11.09099, 77.34710],
    [11.09197, 77.34733],
    [11.092148267987309, 77.3472053461007],
    [11.095890876685973, 77.34862706664317],
    [11.095852580934414, 77.34881236339962],
    [11.09704932745358,  77.34919496115256],
    [11.097036379464594, 77.34976281681078],
    [11.096690351546467, 77.34974799831959],
    [11.09669064624604, 77.35019191603459],
    [11.097097987992818, 77.35025001487233],
    // [11.097336101583975, 77.35185284076037],
    // [11.097416469607152, 77.35182653436769],

    
    [11.097478793651366, 77.35170121845778],
    // [11.0976468752479, 77.35203551118265],
    // [11.097717072625297, 77.35174746345608],
    // [11.09918326778947, 77.35149565592936],


    // [11.099320931414937, 77.35203003259105],
    // [11.100038585652728, 77.35192983589454],
    [11.100057023538412, 77.35131289157056],
    [11.101768831735788, 77.3511860429383],
    [11.102139551370243, 77.35593527551643],
    [11.10085858213965, 77.35621581380641],
    [11.101051135966172, 77.3578642729373],
    [ 11.100407323516368, 77.3581131112938],
    [ 11.099868398568752, 77.36043253875663],
    // [ 11.098880512561292, 77.35926680218782],
    [ 11.095195350157079, 77.35786121870976],
    [ 11.095041879627821, 77.35731422911567],

    
    [ 11.09532523935769, 77.35602521646257],


    [ 11.09524816265256, 77.35354183841189],
    // [ 11.094869788757828, 77.35278743628916],
    [11.092241108679785, 77.3534666957426],
    [ 11.091911521039215, 77.35301295993547],
    [ 11.091559406931848, 77.35184472954319],
    [ 11.091491641151494, 77.35153218996145],
    [ 11.090563519249073, 77.35130982791182],
    [ 11.0909430038961, 77.346993481983],
  ];

  const zonePolygon2 = L.polygon(zoneCoordinates2, {
    color: 'purple', // Outline color
    weight: 2, // Outline weight
    fillColor: '#850580', // Fill color
    fillOpacity: 0.07, // Fill opacity
    dashArray: '4 4' // Dotted line pattern (4 pixels dash, 4 pixels gap)
  }).addTo(this.map);

  // Bind a popup to the polygon
  zonePolygon2.bindPopup('𝐙𝐎𝐍𝐄 - 𝟓𝟎');

  // Caption for the polygon
  const captionIcon2 = L.divIcon({
    className: 'polygon-caption',
    html: '<div class="caption-text" style="font-size: 16px; font-weight: bold; color: yellow;">Zone50</div>',
    iconSize: undefined // Let CSS handle the size
  });
  
  // Choose an appropriate position for the caption within the polygon
  const captionMarker2 = L.marker([11.09715031849254, 77.35222735143311], { icon: captionIcon2 }).addTo(this.map);
  

// Zone 30 Pipelines
 const pipeline1Coordinates: L.LatLngTuple[] = [
  [11.114458388486424, 77.33500635120451],
  [11.114466787117218, 77.33551182313484],
  [11.1140465203202, 77.33586026736057],
  [11.11440702023734, 77.3369572884329],
  [11.114573817167168, 77.33942843337819],
  [11.112159210166407, 77.33909985474223],
  [11.11620495690276, 77.33966923212134],
  [11.116203154110831, 77.34004732654506],
  [11.11620495690276, 77.33966923212134],
  [11.119046675378652, 77.34007428638648],
  [11.11949252427973, 77.34204068614193],
  [11.120526706774275, 77.3418632220837],
  [11.120912930760998, 77.34323706639786],
  [11.120983914566528, 77.34354471165241],
  [11.120499639850108, 77.34359901437912],
  [11.122021343592115, 77.34342543815458],

];
// ELSR TO 60 FEET ROAD SIDE
const pipeline2Coordinates: L.LatLngTuple[] = [

  [11.114458388486424, 77.33500635120451],
  [11.114466787117218, 77.33551182313484],
  [11.115937841517377, 77.33462151768711],
  [11.119853111805059, 77.3326482232384],
  [11.119789550138456, 77.33432602294337],
  [11.121271425462325, 77.33435881610006],
  [11.121877153006816, 77.334369627053],
];
// PT1
const pipeline12Coordinates: L.LatLngTuple[] = [

  [11.114419988861792, 77.33716945212092],
  [11.114278428492765, 77.33718031475209],
];

// PT2
const pipeline13Coordinates: L.LatLngTuple[] = [

  [11.114419988861792, 77.33716945212092],
  [11.11612936760516, 77.33701718832637],
  [11.116339521025987, 77.3377924402536],
  [11.117032233762986, 77.33764132443618],
  [11.117189126824542, 77.337593468334],
  [11.11730879964507, 77.3385405194359],
];

// DMA2&PT3
const pipeline14Coordinates: L.LatLngTuple[] = [

  [11.112161359511928, 77.33910001943036],
  [11.111603484364878, 77.34007989355203],
];

// INDMA1
const pipeline15Coordinates: L.LatLngTuple[] = [

  [11.112161359511928, 77.33910001943036],
  [11.112490641910124, 77.33798357533695],
  [11.112316009512726, 77.33770594480247],
];

// PT5
const pipeline16Coordinates: L.LatLngTuple[] = [

  [11.113777040297647, 77.3393244689361],
  [11.113668008163284, 77.34004688700534],
  [11.114060461279657, 77.34010263338163],
];

// PT4
const pipeline17Coordinates: L.LatLngTuple[] = [

  [11.113668008163284, 77.34004688700534],
  [11.113511486779553, 77.34075472337877],
  [11.112593435801582, 77.34307468543497],
  [11.112504368602801, 77.34308523098744],
  [11.112394810935564, 77.34346926020606],
];

// PT4
const pipeline18Coordinates: L.LatLngTuple[] = [

  [11.11349614138207, 77.34077084935431],
  [11.113020202517726, 77.34077916213812],
  [11.112274305881341, 77.34055198544432],
  [11.111945805184428, 77.34157754194645],
  [11.111357497148347, 77.3415620904115],
  [11.111431120176627, 77.34202426387645],
];

// PT9,INDMA9&6
const pipeline19Coordinates: L.LatLngTuple[] = [

  [11.11949252427973, 77.34204068614193],
  [11.118912682258705, 77.34211502059294],
  [11.11862795416209, 77.34214835405379],
  [11.118884045082183, 77.34352196151642],
  [11.118478389694136, 77.34367750387763],
  [11.118500760550537, 77.34375528794091],
  [11.118478389694136, 77.34367750387763],
  [11.117884478191282, 77.34383084503813],
  [11.117420253508437, 77.34383764445644],
  [11.117079571180035, 77.34378831983636],
  [11.115676137466014, 77.34356622022031],
  [11.115482567279095, 77.34490150481682],

];

// INDMA9
const pipeline20Coordinates: L.LatLngTuple[] = [

  [11.11913902077756, 77.34208519486461],
  [11.119288158252296, 77.34283788339445],
];

// INDMA9
const pipeline21Coordinates: L.LatLngTuple[] = [

  [11.120501768707147, 77.3435993257469],
  [11.120544340714257, 77.34498301943643],
  [11.119323281724645, 77.34509426915737],
  [11.119276825425013, 77.34686215227708],
];

// PT7,8,INDMA8
const pipeline22Coordinates: L.LatLngTuple[] = [

  [11.121877153006816, 77.3343696270531],
  [11.121830230686083, 77.33390667245737],
  [11.121831573995589, 77.33354912712649],
  [11.121830230686083, 77.33390667245737],
  [11.121877153006816, 77.3343696270531],
  [11.122290710174214, 77.33543860621518],
  [11.122378890105448, 77.33594088974526],
  [11.122309738384667, 77.33915249664527],
  [11.122280432094312, 77.33965665732093],
  [11.122202358475025, 77.3402566996179],
];

// PT13,10&14
const pipeline23Coordinates: L.LatLngTuple[] = [

  [11.122864789024637, 77.34081099839511],
  [11.122886655451401, 77.34067196439933],
  [11.122198889988113, 77.34057943014604],
  [11.122068087792957, 77.34117086651575],
  [11.121267476164677, 77.34102894455776],
  [11.121399458662477, 77.34168176882787],
  [11.121765681721621, 77.34269775201555],
  [11.121963508260892, 77.34312707685885],
  [11.122033553112498, 77.34343461976762],
  [11.122873924591248, 77.3433828677654],
  [11.122858050062133, 77.3435796585227],
  [11.122782873755815, 77.34377325713065],
  [11.122735467686352, 77.34402342717823],
  [11.122742607684827, 77.3445064732059],
  [11.124268817447527, 77.34470974719702],
  [11.124209951570407, 77.34508372045498],
  [11.123872428669335, 77.34643019441243],
  [11.123695353339855, 77.34642318585037],
  [11.12368388429335, 77.34650573050456],
];

// PT12,INDMA11
const pipeline24Coordinates: L.LatLngTuple[] = [

  [11.123695353339855, 77.34642318585037],
  [11.122680210240983, 77.34636255251014],
  [11.122499843517188, 77.34639803123902],
  [11.122442729079866, 77.34633647680677],
  [11.122409622955937, 77.34570071009111],
  [11.122326037194952, 77.34489001242589],
  [11.121526128626185, 77.34498240741324],
  [11.12183792870485, 77.34345269868788],
];



// PT12,INDMA13
const pipeline25Coordinates: L.LatLngTuple[] = [

  [11.122797101611495, 77.34374158739372],
  [11.123038267217645, 77.34372998902496],
];

// PT11
const pipeline26Coordinates: L.LatLngTuple[] = [

  [11.122024994836956, 77.34343176191977],
  [11.122388437088794, 77.34451471064216],
  [11.122308447957959, 77.34451644925197],
];

// INDMA4
const pipeline27Coordinates: L.LatLngTuple[] = [

  [11.122499843517188, 77.34639803123902],
  [11.122480167106042, 77.34669755182398],
  [11.122428005782098, 77.34684699731241],
  [11.119487057280532, 77.34715054089223],
  [11.117658456094377, 77.34669174418573],
  [11.116634317240223, 77.34673665256106],
  [11.113994330967541, 77.34637296859947],
  [11.113770624714645, 77.34639535790137],
  [11.11269281713641, 77.34653333168231],
  [11.112430813881424, 77.34654559457833],
  [11.11244122374648, 77.34662708430817],
];

// INDMA5
const pipeline28Coordinates: L.LatLngTuple[] = [

  [11.115676137466014, 77.34356622022031],
  [11.113922483328587, 77.34336393047677],
  [11.113502959142219, 77.34329711557977],
  [11.113066902667837, 77.34478257441992],
  [11.113118243054437, 77.3458950042216],
];

//  INDMA7
const pipeline29Coordinates: L.LatLngTuple[] = [

  [11.119788245475895, 77.33433142616308],
  [11.119648919093846, 77.3347803479154],
  [11.119628098835786, 77.33505250094031],
  [11.120009730435266, 77.33506886698137],
  [11.119842032185248, 77.33676148830861],
  [11.119871045829282, 77.33689263048862],
  [11.119805178071408, 77.33758270755708],
  [11.119592780651038, 77.33840680437818],
  [11.119691929336458, 77.33958580849347],
  
];


// Zone 50 Pipelines

const pipeline3Coordinates: L.LatLngTuple[] = [
 [11.096980230018199, 77.3500192425115],
 [11.097147812845519, 77.35003183588482],
 [11.097178284778453, 77.35028113772586],
 [11.095884603299094, 77.35012142141287],
 [11.09596822959355, 77.34958494037005],
 
 [11.095809051063503, 77.35055930897481],
 [11.09142166611319, 77.35008699132462],
 [11.091478832614944, 77.34943082267083],
 [11.09097925685325, 77.34940272245761],
 // [11.119789550138456, 77.33432602294337],
 // [11.121271425462325, 77.33435881610006],
];




const pipeline4Coordinates: L.LatLngTuple[] = [
 [11.09715099830978, 77.35005929857043],
 [11.097361774570158, 77.35187628118554],
 [11.100007810637093, 77.35133427017004],
 [11.100944869119544, 77.35123766525973],
 [11.101196257453285, 77.35117265605149],
 [11.101744081376959, 77.35118489351953],
 [11.101780520683732, 77.3515835981914],
 [11.10184800424174, 77.3525943760025],
 [11.101763671253389, 77.35368438796117],
 [11.101790788469861, 77.35434073495523],
//  [11.097341124086812, 77.35185427657115],
//  [11.097864885815735, 77.35415309269511],
//  [11.098167562611701, 77.355406394212],



 // [11.121271425462325, 77.33435881610006],
];
const pipeline5Coordinates: L.LatLngTuple[] = [
//  [11.096455933631432, 77.35063398497634],
//  [11.095793677521913, 77.35055380060619],
[11.093674029290232, 77.34784165679612],
[11.096079846878828, 77.34888883862197],
[11.09596822959355, 77.34958494037005],
[11.096284531383297, 77.34964116504206],


];
const pipeline6Coordinates: L.LatLngTuple[] = [
//  [11.119786463900072, 77.33432575374682],
//  [11.121274364467261, 77.33436447131626],
[11.094815598263535, 77.35045950545316],
[11.094763024712263, 77.35091834233732],
[11.094284171761648, 77.35093418409781],
[11.09421608093368, 77.35260021245719],


];
const pipeline7Coordinates: L.LatLngTuple[] = [
  // [11.09715099830978, 77.35005929857043],
  // [11.097361774570158, 77.35187628118554],
  // [11.100007810637093, 77.35133427017004],
  // [11.100944869119544, 77.35123766525973],
  // [11.101196257453285, 77.35117265605149],
  // [11.101744081376959, 77.35118489351953],
  // [11.101780520683732, 77.3515835981914],
  // [11.10184800424174, 77.3525943760025],
  // [11.101763671253389, 77.35368438796117],
  // [11.101790788469861, 77.35434073495523],
  // [11.097341124086812, 77.35185427657115],
  // [11.097864885815735, 77.35415309269511],
  // [11.098167562611701, 77.355406394212],
  [11.098393200966507, 77.35166865247275],
  [11.098618777217826, 77.3529271701701],

  
  
  ];
  const pipeline8Coordinates: L.LatLngTuple[] = [
    // [11.09715099830978, 77.35005929857043],
  
    [11.10003706123068, 77.35132691740897],
    [11.100053269496302, 77.35172890309943],
    
    ];
    const pipeline9Coordinates: L.LatLngTuple[] = [
      // [11.09715099830978, 77.35005929857043],
    [11.09736806861227, 77.35187636512254],
    [11.098154047102055, 77.3554277134718],
    [11.097445072471606, 77.35561943679501],
    [11.096829373276542, 77.35588791078943],
      
      
      ];
      const pipeline10Coordinates: L.LatLngTuple[] = [
        // [11.09715099830978, 77.35005929857043],
      [11.098157519488048, 77.35543194410852],
      [11.09836352812417, 77.35541962027948],
      [11.098373195132272, 77.35556976845312],
        
        ];
        const pipeline11Coordinates: L.LatLngTuple[] = [
          [11.09836352812417, 77.35541962027948],
          [11.099302281097406, 77.35534015482234],
          [11.099303786360379, 77.35568261275566],
          [11.099222404039192, 77.35621605804354],
          [11.099124834575823, 77.35756916428686],
          [11.098978222945307, 77.35758992678892],
          [11.098835917800102, 77.35835144510779],
          [11.099050085730418, 77.35839498551871],
          [11.099344229245576, 77.35837782965876],
          [11.099886635821267, 77.35853522314343],
          [11.099686848264978, 77.35937544000062],






          
          ];
 // Add red pipeline
 L.polyline(pipeline1Coordinates, {
   color: '#006FAE',
   weight: 5, // Line thickness
   opacity: 0.7 // Line opacity
 }).addTo(this.map);

 // Add green pipeline
 L.polyline(pipeline2Coordinates, {
   color: '#006FAE',
   weight: 5, // Line thickness
   opacity: 0.7 // Line opacity
 }).addTo(this.map);


 L.polyline(pipeline12Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline13Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline14Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline15Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline16Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline17Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline18Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline19Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline20Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline21Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline22Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline23Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline24Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline25Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline26Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline27Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline28Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline29Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

 L.polyline(pipeline3Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline4Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline5Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

// Red pipeline that is always visible
L.polyline(pipeline6Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);


L.polyline(pipeline7Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);

L.polyline(pipeline8Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);


L.polyline(pipeline9Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);



L.polyline(pipeline10Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);



L.polyline(pipeline11Coordinates, {
  color: '#006FAE',
  weight: 5, // Line thickness
  opacity: 0.7 // Line opacity
}).addTo(this.map);






  // Handle zoom-based visibility
  this.map.on('zoomend', () => {
    const currentZoom = this.map.getZoom();
    if (currentZoom < 15) {
      this.map.removeLayer(captionMarker1);
      this.map.removeLayer(captionMarker2);

      if (this.marker1 && this.map.hasLayer(this.marker1)) {
        this.map.removeLayer(this.marker1);
      }
      if (this.textOverlay1 && this.map.hasLayer(this.textOverlay1)) {
        this.map.removeLayer(this.textOverlay1);
      }
      
      if (this.marker2 && this.map.hasLayer(this.marker2)) {
        this.map.removeLayer(this.marker2);
      }
      if (this.textOverlay2 && this.map.hasLayer(this.textOverlay2)) {
        this.map.removeLayer(this.textOverlay2);
      }

      if (this.marker3 && this.map.hasLayer(this.marker3)) {
        this.map.removeLayer(this.marker3);
      }
      if (this.textOverlay3 && this.map.hasLayer(this.textOverlay3)) {
        this.map.removeLayer(this.textOverlay3);
      }

      if (this.marker4 && this.map.hasLayer(this.marker4)) {
        this.map.removeLayer(this.marker4);
      }
      if (this.textOverlay4 && this.map.hasLayer(this.textOverlay4)) {
        this.map.removeLayer(this.textOverlay4);
      }

      if (this.marker5 && this.map.hasLayer(this.marker5)) {
        this.map.removeLayer(this.marker5);
      }
      if (this.textOverlay5 && this.map.hasLayer(this.textOverlay5)) {
        this.map.removeLayer(this.textOverlay5);
      }

      if (this.marker6 && this.map.hasLayer(this.marker6)) {
        this.map.removeLayer(this.marker6);
      }
      if (this.textOverlay6 && this.map.hasLayer(this.textOverlay6)) {
        this.map.removeLayer(this.textOverlay6);
      }

      if (this.marker7 && this.map.hasLayer(this.marker7)) {
        this.map.removeLayer(this.marker7);
      }
      if (this.textOverlay7 && this.map.hasLayer(this.textOverlay7)) {
        this.map.removeLayer(this.textOverlay7);
      }

      
      if (this.marker8 && this.map.hasLayer(this.marker8)) {
        this.map.removeLayer(this.marker8);
      }
      if (this.textOverlay8 && this.map.hasLayer(this.textOverlay8)) {
        this.map.removeLayer(this.textOverlay8);
      }
      if (this.marker9 && this.map.hasLayer(this.marker9)) {
        this.map.removeLayer(this.marker9);
      }
      if (this.textOverlay9 && this.map.hasLayer(this.textOverlay9)) {
        this.map.removeLayer(this.textOverlay9);
      }
      if (this.marker10 && this.map.hasLayer(this.marker10)) {
        this.map.removeLayer(this.marker10);
      }
      if (this.textOverlay10 && this.map.hasLayer(this.textOverlay10)) {
        this.map.removeLayer(this.textOverlay10);
      }

      if (this.marker11 && this.map.hasLayer(this.marker11)) {
        this.map.removeLayer(this.marker11);
      }
      if (this.textOverlay11 && this.map.hasLayer(this.textOverlay11)) {
        this.map.removeLayer(this.textOverlay11);
      }
      if (this.marker12 && this.map.hasLayer(this.marker12)) {
        this.map.removeLayer(this.marker12);
      }
      if (this.textOverlay12 && this.map.hasLayer(this.textOverlay12)) {
        this.map.removeLayer(this.textOverlay12);
      }

      if (this.marker13 && this.map.hasLayer(this.marker13)) {
        this.map.removeLayer(this.marker13);
      }
      if (this.textOverlay13 && this.map.hasLayer(this.textOverlay13)) {
        this.map.removeLayer(this.textOverlay13);
      }

      if (this.marker14 && this.map.hasLayer(this.marker14)) {
        this.map.removeLayer(this.marker14);
      }
      if (this.textOverlay14 && this.map.hasLayer(this.textOverlay14)) {
        this.map.removeLayer(this.textOverlay14);
      }
      if (this.marker15 && this.map.hasLayer(this.marker15)) {
        this.map.removeLayer(this.marker15);
      }
      if (this.textOverlay15 && this.map.hasLayer(this.textOverlay15)) {
        this.map.removeLayer(this.textOverlay15);
      }
      if (this.marker16 && this.map.hasLayer(this.marker16)) {
        this.map.removeLayer(this.marker16);
      }
      if (this.textOverlay16 && this.map.hasLayer(this.textOverlay16)) {
        this.map.removeLayer(this.textOverlay16);
      }
      if (this.marker17 && this.map.hasLayer(this.marker17)) {
        this.map.removeLayer(this.marker17);
      }
      if (this.textOverlay17 && this.map.hasLayer(this.textOverlay17)) {
        this.map.removeLayer(this.textOverlay17);
      }
      if (this.marker18 && this.map.hasLayer(this.marker18)) {
        this.map.removeLayer(this.marker18);
      }
      if (this.textOverlay18 && this.map.hasLayer(this.textOverlay18)) {
        this.map.removeLayer(this.textOverlay18);
      }
      if (this.marker19 && this.map.hasLayer(this.marker19)) {
        this.map.removeLayer(this.marker19);
      }
      if (this.textOverlay19 && this.map.hasLayer(this.textOverlay19)) {
        this.map.removeLayer(this.textOverlay19);
      }
      if (this.marker20 && this.map.hasLayer(this.marker20)) {
        this.map.removeLayer(this.marker20);
      }
      if (this.textOverlay20 && this.map.hasLayer(this.textOverlay20)) {
        this.map.removeLayer(this.textOverlay20);
      }
      if (this.marker21 && this.map.hasLayer(this.marker21)) {
        this.map.removeLayer(this.marker21);
      }
      if (this.textOverlay21 && this.map.hasLayer(this.textOverlay21)) {
        this.map.removeLayer(this.textOverlay21);
      }
      if (this.marker22 && this.map.hasLayer(this.marker22)) {
        this.map.removeLayer(this.marker22);
      }
      if (this.textOverlay22 && this.map.hasLayer(this.textOverlay22)) {
        this.map.removeLayer(this.textOverlay22);
      }
      if (this.marker23 && this.map.hasLayer(this.marker23)) {
        this.map.removeLayer(this.marker23);
      }
      if (this.textOverlay23 && this.map.hasLayer(this.textOverlay23)) {
        this.map.removeLayer(this.textOverlay23);
      }
      if (this.marker24 && this.map.hasLayer(this.marker24)) {
        this.map.removeLayer(this.marker24);
      }
      if (this.textOverlay24 && this.map.hasLayer(this.textOverlay24)) {
        this.map.removeLayer(this.textOverlay24);
      }
      if (this.marker25 && this.map.hasLayer(this.marker25)) {
        this.map.removeLayer(this.marker25);
      }
      if (this.textOverlay25 && this.map.hasLayer(this.textOverlay25)) {
        this.map.removeLayer(this.textOverlay25);
      }
      if (this.marker26 && this.map.hasLayer(this.marker26)) {
        this.map.removeLayer(this.marker26);
      }
      if (this.textOverlay26 && this.map.hasLayer(this.textOverlay26)) {
        this.map.removeLayer(this.textOverlay26);
      }
      if (this.marker27 && this.map.hasLayer(this.marker27)) {
        this.map.removeLayer(this.marker27);
      }
      if (this.textOverlay27 && this.map.hasLayer(this.textOverlay27)) {
        this.map.removeLayer(this.textOverlay27);
      }
      if (this.marker28 && this.map.hasLayer(this.marker28)) {
        this.map.removeLayer(this.marker28);
      }
      if (this.textOverlay28 && this.map.hasLayer(this.textOverlay28)) {
        this.map.removeLayer(this.textOverlay28);
      }
      if (this.marker29 && this.map.hasLayer(this.marker29)) {
        this.map.removeLayer(this.marker29);
      }
      if (this.textOverlay29 && this.map.hasLayer(this.textOverlay29)) {
        this.map.removeLayer(this.textOverlay29);
      }
      if (this.marker30 && this.map.hasLayer(this.marker30)) {
        this.map.removeLayer(this.marker30);
      }
      if (this.textOverlay30 && this.map.hasLayer(this.textOverlay30)) {
        this.map.removeLayer(this.textOverlay30);
      }
      if (this.marker31 && this.map.hasLayer(this.marker31)) {
        this.map.removeLayer(this.marker31);
      }
      if (this.textOverlay31 && this.map.hasLayer(this.textOverlay31)) {
        this.map.removeLayer(this.textOverlay31);
      }
      if (this.marker32 && this.map.hasLayer(this.marker32)) {
        this.map.removeLayer(this.marker32);
      }
      if (this.textOverlay32 && this.map.hasLayer(this.textOverlay32)) {
        this.map.removeLayer(this.textOverlay32);
      }
      if (this.marker33 && this.map.hasLayer(this.marker33)) {
        this.map.removeLayer(this.marker33);
      }
      if (this.textOverlay33 && this.map.hasLayer(this.textOverlay33)) {
        this.map.removeLayer(this.textOverlay33);
      }
      if (this.marker34 && this.map.hasLayer(this.marker34)) {
        this.map.removeLayer(this.marker34);
      }
      if (this.textOverlay34 && this.map.hasLayer(this.textOverlay34)) {
        this.map.removeLayer(this.textOverlay34);
      }
      if (this.marker35 && this.map.hasLayer(this.marker35)) {
        this.map.removeLayer(this.marker35);
      }
      if (this.textOverlay35 && this.map.hasLayer(this.textOverlay35)) {
        this.map.removeLayer(this.textOverlay35);
      }
      if (this.marker36 && this.map.hasLayer(this.marker36)) {
        this.map.removeLayer(this.marker36);
      }
      if (this.textOverlay36 && this.map.hasLayer(this.textOverlay36)) {
        this.map.removeLayer(this.textOverlay36);
      }
      if (this.marker37 && this.map.hasLayer(this.marker37)) {
        this.map.removeLayer(this.marker37);
      }
      if (this.textOverlay37 && this.map.hasLayer(this.textOverlay37)) {
        this.map.removeLayer(this.textOverlay37);
      }
      if (this.marker38 && this.map.hasLayer(this.marker38)) {
        this.map.removeLayer(this.marker38);
      }
      if (this.textOverlay38 && this.map.hasLayer(this.textOverlay38)) {
        this.map.removeLayer(this.textOverlay38);
      }
      if (this.marker39 && this.map.hasLayer(this.marker39)) {
        this.map.removeLayer(this.marker39);
      }
      if (this.textOverlay39 && this.map.hasLayer(this.textOverlay39)) {
        this.map.removeLayer(this.textOverlay39);
      }
      if (this.marker40 && this.map.hasLayer(this.marker40)) {
        this.map.removeLayer(this.marker40);
      }
      if (this.textOverlay40 && this.map.hasLayer(this.textOverlay40)) {
        this.map.removeLayer(this.textOverlay40);
      }
      if (this.marker41 && this.map.hasLayer(this.marker41)) {
        this.map.removeLayer(this.marker41);
      }
      if (this.textOverlay41 && this.map.hasLayer(this.textOverlay41)) {
        this.map.removeLayer(this.textOverlay41);
      }
      if (this.marker42 && this.map.hasLayer(this.marker42)) {
        this.map.removeLayer(this.marker42);
      }
      if (this.textOverlay42 && this.map.hasLayer(this.textOverlay42)) {
        this.map.removeLayer(this.textOverlay42);
      }
      if (this.marker43 && this.map.hasLayer(this.marker43)) {
        this.map.removeLayer(this.marker43);
      }
      if (this.textOverlay43 && this.map.hasLayer(this.textOverlay43)) {
        this.map.removeLayer(this.textOverlay43);
      }
      if (this.marker44 && this.map.hasLayer(this.marker44)) {
        this.map.removeLayer(this.marker44);
      }
      if (this.textOverlay44 && this.map.hasLayer(this.textOverlay44)) {
        this.map.removeLayer(this.textOverlay44);
      }
      if (this.marker45 && this.map.hasLayer(this.marker45)) {
        this.map.removeLayer(this.marker45);
      }
      if (this.textOverlay45 && this.map.hasLayer(this.textOverlay45)) {
        this.map.removeLayer(this.textOverlay45);
      }
      // if (this.marker46 && this.map.hasLayer(this.marker46)) {
      //   this.map.removeLayer(this.marker46);
      // }
      // if (this.textOverlay46 && this.map.hasLayer(this.textOverlay46)) {
      //   this.map.removeLayer(this.textOverlay46);
      // }
      if (this.marker47 && this.map.hasLayer(this.marker47)) {
        this.map.removeLayer(this.marker47);
      }
      if (this.textOverlay47 && this.map.hasLayer(this.textOverlay47)) {
        this.map.removeLayer(this.textOverlay47);
      }
      if (this.marker48 && this.map.hasLayer(this.marker48)) {
        this.map.removeLayer(this.marker48);
      }
      if (this.textOverlay48 && this.map.hasLayer(this.textOverlay48)) {
        this.map.removeLayer(this.textOverlay48);
      }
      if (this.marker49 && this.map.hasLayer(this.marker49)) {
        this.map.removeLayer(this.marker49);
      }
      if (this.textOverlay49 && this.map.hasLayer(this.textOverlay49)) {
        this.map.removeLayer(this.textOverlay49);
      }
      if (this.marker50 && this.map.hasLayer(this.marker50)) {
        this.map.removeLayer(this.marker50);
      }
      if (this.textOverlay50 && this.map.hasLayer(this.textOverlay50)) {
        this.map.removeLayer(this.textOverlay50);
      }
      if (this.marker51 && this.map.hasLayer(this.marker51)) {
        this.map.removeLayer(this.marker51);
      }
      if (this.textOverlay51 && this.map.hasLayer(this.textOverlay51)) {
        this.map.removeLayer(this.textOverlay51);
      }
      if (this.marker52 && this.map.hasLayer(this.marker52)) {
        this.map.removeLayer(this.marker52);
      }
      if (this.textOverlay52 && this.map.hasLayer(this.textOverlay52)) {
        this.map.removeLayer(this.textOverlay52);
      }
    } else {
      if (this.marker1 && !this.map.hasLayer(this.marker1)) {
        this.marker1.addTo(this.map);
      }
      if (this.textOverlay1 && !this.map.hasLayer(this.textOverlay1)) {
        this.textOverlay1.addTo(this.map);
      }
      if (this.marker2 && !this.map.hasLayer(this.marker2)) {
        this.marker2.addTo(this.map);
      }
      if (this.textOverlay2 && !this.map.hasLayer(this.textOverlay2)) {
        this.textOverlay2.addTo(this.map);
      }
      if (this.marker3 && !this.map.hasLayer(this.marker3)) {
        this.marker3.addTo(this.map);
      }
      if (this.textOverlay3 && !this.map.hasLayer(this.textOverlay3)) {
        this.textOverlay3.addTo(this.map);
      }

      if (this.marker4 && !this.map.hasLayer(this.marker4)) {
        this.marker4.addTo(this.map);
      }
      if (this.textOverlay4 && !this.map.hasLayer(this.textOverlay4)) {
        this.textOverlay4.addTo(this.map);
      }


      if (this.marker5 && !this.map.hasLayer(this.marker5)) {
        this.marker5.addTo(this.map);
      }
      if (this.textOverlay5 && !this.map.hasLayer(this.textOverlay5)) {
        this.textOverlay5.addTo(this.map);
      }

      if (this.marker6 && !this.map.hasLayer(this.marker6)) {
        this.marker6.addTo(this.map);
      }
      if (this.textOverlay6 && !this.map.hasLayer(this.textOverlay6)) {
        this.textOverlay6.addTo(this.map);
      }

      if (this.marker7 && !this.map.hasLayer(this.marker7)) {
        this.marker7.addTo(this.map);
      }
      if (this.textOverlay7 && !this.map.hasLayer(this.textOverlay7)) {
        this.textOverlay7.addTo(this.map);
      }
      if (this.marker8 && !this.map.hasLayer(this.marker8)) {
        this.marker8.addTo(this.map);
      }
      if (this.textOverlay8 && !this.map.hasLayer(this.textOverlay8)) {
        this.textOverlay8.addTo(this.map);
      }
      if (this.marker9 && !this.map.hasLayer(this.marker9)) {
        this.marker9.addTo(this.map);
      }
      if (this.textOverlay9 && !this.map.hasLayer(this.textOverlay9)) {
        this.textOverlay9.addTo(this.map);
      }
      if (this.marker10 && !this.map.hasLayer(this.marker10)) {
        this.marker10.addTo(this.map);
      }
      if (this.textOverlay10 && !this.map.hasLayer(this.textOverlay10)) {
        this.textOverlay10.addTo(this.map);
      }
      if (this.marker11 && !this.map.hasLayer(this.marker11)) {
        this.marker11.addTo(this.map);
      }
      if (this.textOverlay11 && !this.map.hasLayer(this.textOverlay11)) {
        this.textOverlay11.addTo(this.map);
      }
      if (this.marker12 && !this.map.hasLayer(this.marker12)) {
        this.marker12.addTo(this.map);
      }
      if (this.textOverlay12 && !this.map.hasLayer(this.textOverlay12)) {
        this.textOverlay12.addTo(this.map);
      }
      if (this.marker13 && !this.map.hasLayer(this.marker13)) {
        this.marker13.addTo(this.map);
      }
      if (this.textOverlay13 && !this.map.hasLayer(this.textOverlay13)) {
        this.textOverlay13.addTo(this.map);
      }
      if (this.marker14 && !this.map.hasLayer(this.marker14)) {
        this.marker14.addTo(this.map);
      }
      if (this.textOverlay14 && !this.map.hasLayer(this.textOverlay14)) {
        this.textOverlay14.addTo(this.map);
      }
      if (this.marker15 && !this.map.hasLayer(this.marker15)) {
        this.marker15.addTo(this.map);
      }
      if (this.textOverlay15 && !this.map.hasLayer(this.textOverlay15)) {
        this.textOverlay15.addTo(this.map);
      }
      if (this.marker16 && !this.map.hasLayer(this.marker16)) {
        this.marker16.addTo(this.map);
      }
      if (this.textOverlay16 && !this.map.hasLayer(this.textOverlay16)) {
        this.textOverlay16.addTo(this.map);
      }
      if (this.marker17 && !this.map.hasLayer(this.marker17)) {
        this.marker17.addTo(this.map);
      }
      if (this.textOverlay17 && !this.map.hasLayer(this.textOverlay17)) {
        this.textOverlay17.addTo(this.map);
      }
      if (this.marker18 && !this.map.hasLayer(this.marker18)) {
        this.marker18.addTo(this.map);
      }
      if (this.textOverlay18 && !this.map.hasLayer(this.textOverlay18)) {
        this.textOverlay18.addTo(this.map);
      }
      if (this.marker19 && !this.map.hasLayer(this.marker19)) {
        this.marker19.addTo(this.map);
      }
      if (this.textOverlay19 && !this.map.hasLayer(this.textOverlay19)) {
        this.textOverlay19.addTo(this.map);
      }
      if (this.marker20 && !this.map.hasLayer(this.marker20)) {
        this.marker20.addTo(this.map);
      }
      if (this.textOverlay20 && !this.map.hasLayer(this.textOverlay20)) {
        this.textOverlay20.addTo(this.map);
      }
      if (this.marker21 && !this.map.hasLayer(this.marker21)) {
        this.marker21.addTo(this.map);
      }
      if (this.textOverlay21 && !this.map.hasLayer(this.textOverlay21)) {
        this.textOverlay21.addTo(this.map);
      }
      if (this.marker22 && !this.map.hasLayer(this.marker22)) {
        this.marker22.addTo(this.map);
      }
      if (this.textOverlay22 && !this.map.hasLayer(this.textOverlay22)) {
        this.textOverlay22.addTo(this.map);
      }
      if (this.marker23 && !this.map.hasLayer(this.marker23)) {
        this.marker23.addTo(this.map);
      }
      if (this.textOverlay23 && !this.map.hasLayer(this.textOverlay23)) {
        this.textOverlay23.addTo(this.map);
      }
      if (this.marker24 && !this.map.hasLayer(this.marker24)) {
        this.marker24.addTo(this.map);
      }
      if (this.textOverlay24 && !this.map.hasLayer(this.textOverlay24)) {
        this.textOverlay24.addTo(this.map);
      }
      if (this.marker25 && !this.map.hasLayer(this.marker25)) {
        this.marker25.addTo(this.map);
      }
      if (this.textOverlay25 && !this.map.hasLayer(this.textOverlay25)) {
        this.textOverlay25.addTo(this.map);
      }
      if (this.marker26 && !this.map.hasLayer(this.marker26)) {
        this.marker26.addTo(this.map);
      }
      if (this.textOverlay26 && !this.map.hasLayer(this.textOverlay26)) {
        this.textOverlay26.addTo(this.map);
      }
      if (this.marker27 && !this.map.hasLayer(this.marker27)) {
        this.marker27.addTo(this.map);
      }
      if (this.textOverlay27 && !this.map.hasLayer(this.textOverlay27)) {
        this.textOverlay27.addTo(this.map);
      }
      if (this.marker28 && !this.map.hasLayer(this.marker28)) {
        this.marker28.addTo(this.map);
      }
      if (this.textOverlay28 && !this.map.hasLayer(this.textOverlay28)) {
        this.textOverlay28.addTo(this.map);
      }
      if (this.marker29 && !this.map.hasLayer(this.marker29)) {
        this.marker29.addTo(this.map);
      }
      if (this.textOverlay29 && !this.map.hasLayer(this.textOverlay29)) {
        this.textOverlay29.addTo(this.map);
      }
      if (this.marker30 && !this.map.hasLayer(this.marker30)) {
        this.marker30.addTo(this.map);
      }
      if (this.textOverlay30 && !this.map.hasLayer(this.textOverlay30)) {
        this.textOverlay30.addTo(this.map);
      }
      if (this.marker31 && !this.map.hasLayer(this.marker31)) {
        this.marker31.addTo(this.map);
      }
      if (this.textOverlay31 && !this.map.hasLayer(this.textOverlay31)) {
        this.textOverlay31.addTo(this.map);
      }
      if (this.marker32 && !this.map.hasLayer(this.marker32)) {
        this.marker32.addTo(this.map);
      }
      if (this.textOverlay32 && !this.map.hasLayer(this.textOverlay32)) {
        this.textOverlay32.addTo(this.map);
      }
      if (this.marker33 && !this.map.hasLayer(this.marker33)) {
        this.marker33.addTo(this.map);
      }
      if (this.textOverlay33 && !this.map.hasLayer(this.textOverlay33)) {
        this.textOverlay33.addTo(this.map);
      }
      if (this.marker34 && !this.map.hasLayer(this.marker34)) {
        this.marker34.addTo(this.map);
      }
      if (this.textOverlay34 && !this.map.hasLayer(this.textOverlay34)) {
        this.textOverlay34.addTo(this.map);
      }
      if (this.marker35 && !this.map.hasLayer(this.marker35)) {
        this.marker35.addTo(this.map);
      }
      if (this.textOverlay35 && !this.map.hasLayer(this.textOverlay35)) {
        this.textOverlay35.addTo(this.map);
      }
      if (this.marker36 && !this.map.hasLayer(this.marker36)) {
        this.marker36.addTo(this.map);
      }
      if (this.textOverlay36 && !this.map.hasLayer(this.textOverlay36)) {
        this.textOverlay36.addTo(this.map);
      }
      if (this.marker37 && !this.map.hasLayer(this.marker37)) {
        this.marker37.addTo(this.map);
      }
      if (this.textOverlay37 && !this.map.hasLayer(this.textOverlay37)) {
        this.textOverlay37.addTo(this.map);
      }
      if (this.marker38 && !this.map.hasLayer(this.marker38)) {
        this.marker38.addTo(this.map);
      }
      if (this.textOverlay38 && !this.map.hasLayer(this.textOverlay38)) {
        this.textOverlay38.addTo(this.map);
      }
      if (this.marker39 && !this.map.hasLayer(this.marker39)) {
        this.marker39.addTo(this.map);
      }
      if (this.textOverlay39 && !this.map.hasLayer(this.textOverlay39)) {
        this.textOverlay39.addTo(this.map);
      }
      if (this.marker40 && !this.map.hasLayer(this.marker40)) {
        this.marker40.addTo(this.map);
      }
      if (this.textOverlay40 && !this.map.hasLayer(this.textOverlay40)) {
        this.textOverlay40.addTo(this.map);
      }
      if (this.marker41 && !this.map.hasLayer(this.marker41)) {
        this.marker41.addTo(this.map);
      }
      if (this.textOverlay41 && !this.map.hasLayer(this.textOverlay41)) {
        this.textOverlay41.addTo(this.map);
      }
      if (this.marker42 && !this.map.hasLayer(this.marker42)) {
        this.marker42.addTo(this.map);
      }
      if (this.textOverlay42 && !this.map.hasLayer(this.textOverlay42)) {
        this.textOverlay42.addTo(this.map);
      }
      if (this.marker43 && !this.map.hasLayer(this.marker43)) {
        this.marker43.addTo(this.map);
      }
      if (this.textOverlay43 && !this.map.hasLayer(this.textOverlay43)) {
        this.textOverlay43.addTo(this.map);
      }
      if (this.marker44 && !this.map.hasLayer(this.marker44)) {
        this.marker44.addTo(this.map);
      }
      if (this.textOverlay44 && !this.map.hasLayer(this.textOverlay44)) {
        this.textOverlay44.addTo(this.map);
      }
      if (this.marker45 && !this.map.hasLayer(this.marker45)) {
        this.marker45.addTo(this.map);
      }
      if (this.textOverlay45 && !this.map.hasLayer(this.textOverlay45)) {
        this.textOverlay45.addTo(this.map);
      }
      // if (this.marker46 && !this.map.hasLayer(this.marker46)) {
      //   this.marker46.addTo(this.map);
      // }
      // if (this.textOverlay46 && !this.map.hasLayer(this.textOverlay46)) {
      //   this.textOverlay46.addTo(this.map);
      // }
      if (this.marker47 && !this.map.hasLayer(this.marker47)) {
        this.marker47.addTo(this.map);
      }
      if (this.textOverlay47 && !this.map.hasLayer(this.textOverlay47)) {
        this.textOverlay47.addTo(this.map);
      }
      if (this.marker48 && !this.map.hasLayer(this.marker48)) {
        this.marker48.addTo(this.map);
      }
      if (this.textOverlay48 && !this.map.hasLayer(this.textOverlay48)) {
        this.textOverlay48.addTo(this.map);
      }
      if (this.marker49 && !this.map.hasLayer(this.marker49)) {
        this.marker49.addTo(this.map);
      }
      if (this.textOverlay49 && !this.map.hasLayer(this.textOverlay49)) {
        this.textOverlay49.addTo(this.map);
      }
      if (this.marker50 && !this.map.hasLayer(this.marker50)) {
        this.marker50.addTo(this.map);
      }
      if (this.textOverlay50 && !this.map.hasLayer(this.textOverlay50)) {
        this.textOverlay50.addTo(this.map);
      }
      if (this.marker51 && !this.map.hasLayer(this.marker51)) {
        this.marker51.addTo(this.map);
      }
      if (this.textOverlay51 && !this.map.hasLayer(this.textOverlay51)) {
        this.textOverlay51.addTo(this.map);
      }
      if (this.marker52 && !this.map.hasLayer(this.marker52)) {
        this.marker52.addTo(this.map);
      }
      if (this.textOverlay52 && !this.map.hasLayer(this.textOverlay52)) {
        this.textOverlay52.addTo(this.map);
      }
    }
  });

  // Add event listeners for marker interaction
  if (this.marker1) {
    this.marker1.on('mouseover', () => this.marker1!.openPopup());
  }
  if (this.marker1) {
    this.marker1.on('click', () => this.rout.navigateByUrl('/Pressure1'));
  }
  if (this.marker2) {
    this.marker2.on('mouseover', () => this.marker2!.openPopup());
  }
  if (this.marker2) {
    this.marker2.on('click', () => this.rout.navigateByUrl('/Pressure2'));
  }
  if (this.marker3) {
    this.marker3.on('mouseover', () => this.marker3!.openPopup());
  }
  if (this.marker3) {
    this.marker3.on('click', () => this.rout.navigateByUrl('/Pressure3'));
  }
  if (this.marker4) {
    this.marker4.on('mouseover', () => this.marker4!.openPopup());
  }
  if (this.marker4) {
    this.marker4.on('click', () => this.rout.navigateByUrl('/Pressure4'));
  }
  if (this.marker5) {
    this.marker5.on('mouseover', () => this.marker5!.openPopup());
  }
  if (this.marker5) {
    this.marker5.on('click', () => this.rout.navigateByUrl('/Pressure5'));
  }
  if (this.marker6) {
    this.marker6.on('mouseover', () => this.marker6!.openPopup());
  }
  if (this.marker6) {
    this.marker6.on('click', () => this.rout.navigateByUrl('/Pressure6'));
  }
  if (this.marker7) {
    this.marker7.on('mouseover', () => this.marker7!.openPopup());
  }
  if (this.marker7) {
    this.marker7.on('click', () => this.rout.navigateByUrl('/Pressure7'));
  }
  if (this.marker8) {
    this.marker8.on('mouseover', () => this.marker8!.openPopup());
  }
  if (this.marker8) {
    this.marker8.on('click', () => this.rout.navigateByUrl('/Pressure8'));
  }
  if (this.marker9) {
    this.marker9.on('mouseover', () => this.marker9!.openPopup());
  }
  if (this.marker9) {
    this.marker9.on('click', () => this.rout.navigateByUrl('/Pressure9'));
  }
  if (this.marker10) {
    this.marker10.on('mouseover', () => this.marker10!.openPopup());
  }
  if (this.marker10) {
    this.marker10.on('click', () => this.rout.navigateByUrl('/Pressure10'));
  }
  if (this.marker11) {
    this.marker11.on('mouseover', () => this.marker11!.openPopup());
  }
  if (this.marker11) {
    this.marker11.on('click', () => this.rout.navigateByUrl('/Chart1'));
  }
  if (this.marker12) {
    this.marker12.on('mouseover', () => this.marker12!.openPopup());
  }
  if (this.marker12) {
    this.marker12.on('click', () => this.rout.navigateByUrl('/Chart2'));
  }
  if (this.marker13) {
    this.marker13.on('mouseover', () => this.marker13!.openPopup());
  }
  if (this.marker14) {
    this.marker14.on('mouseover', () => this.marker14!.openPopup());
  }
  if (this.marker15) {
    this.marker15.on('mouseover', () => this.marker15!.openPopup());
  }
  if (this.marker16) {
    this.marker16.on('mouseover', () => this.marker16!.openPopup());
  }
  if (this.marker17) {
    this.marker17.on('mouseover', () => this.marker17!.openPopup());
  }
  if (this.marker18) {
    this.marker18.on('mouseover', () => this.marker18!.openPopup());
  }
  if (this.marker19) {
    this.marker19.on('mouseover', () => this.marker19!.openPopup());
  }
  if (this.marker20) {
    this.marker20.on('mouseover', () => this.marker20!.openPopup());
  }
  if (this.marker21) {
    this.marker21.on('mouseover', () => this.marker21!.openPopup());
  }
  if (this.marker22) {
    this.marker22.on('mouseover', () => this.marker22!.openPopup());
  }
  if (this.marker23) {
    this.marker23.on('mouseover', () => this.marker23!.openPopup());
  }
  if (this.marker24) {
    this.marker24.on('mouseover', () => this.marker24!.openPopup());
  }
  if (this.marker25) {
    this.marker25.on('mouseover', () => this.marker25!.openPopup());
  }
  if (this.marker26) {
    this.marker26.on('mouseover', () => this.marker26!.openPopup());
  }
  if (this.marker27) {
    this.marker27.on('mouseover', () => this.marker27!.openPopup());
  }
  if (this.marker28) {
    this.marker28.on('mouseover', () => this.marker28!.openPopup());
  }
  if (this.marker29) {
    this.marker29.on('mouseover', () => this.marker29!.openPopup());
  }
  if (this.marker30) {
    this.marker30.on('mouseover', () => this.marker30!.openPopup());
  }
  if (this.marker31) {
    this.marker31.on('mouseover', () => this.marker31!.openPopup());
  }
  if (this.marker32) {
    this.marker32.on('mouseover', () => this.marker32!.openPopup());
  }
  if (this.marker33) {
    this.marker33.on('mouseover', () => this.marker33!.openPopup());
  }
  if (this.marker34) {
    this.marker34.on('mouseover', () => this.marker34!.openPopup());
  }
  if (this.marker35) {
    this.marker35.on('mouseover', () => this.marker35!.openPopup());
  }
  if (this.marker36) {
    this.marker36.on('mouseover', () => this.marker36!.openPopup());
  }
  if (this.marker37) {
    this.marker37.on('mouseover', () => this.marker37!.openPopup());
  }
  if (this.marker38) {
    this.marker38.on('mouseover', () => this.marker38!.openPopup());
  }
  if (this.marker39) {
    this.marker39.on('mouseover', () => this.marker39!.openPopup());
  }
  if (this.marker40) {
    this.marker40.on('mouseover', () => this.marker40!.openPopup());
  }
  if (this.marker41) {
    this.marker41.on('mouseover', () => this.marker41!.openPopup());
  }
  if (this.marker42) {
    this.marker42.on('mouseover', () => this.marker42!.openPopup());
  }
  if (this.marker43) {
    this.marker43.on('mouseover', () => this.marker43!.openPopup());
  }
  if (this.marker44) {
    this.marker44.on('mouseover', () => this.marker44!.openPopup());
  }
  if (this.marker45) {
    this.marker45.on('mouseover', () => this.marker45!.openPopup());
  }
  // if (this.marker46) {
  //   this.marker46.on('mouseover', () => this.marker46!.openPopup());
  // }
  if (this.marker47) {
    this.marker47.on('mouseover', () => this.marker47!.openPopup());
  }
  if (this.marker48) {
    this.marker48.on('mouseover', () => this.marker48!.openPopup());
  }
  if (this.marker49) {
    this.marker49.on('mouseover', () => this.marker49!.openPopup());
  }
  if (this.marker50) {
    this.marker50.on('mouseover', () => this.marker50!.openPopup());
  }
  if (this.marker51) {
    this.marker51.on('mouseover', () => this.marker51!.openPopup());
  }
  if (this.marker52) {
    this.marker52.on('mouseover', () => this.marker52!.openPopup());
  }
  

}
}