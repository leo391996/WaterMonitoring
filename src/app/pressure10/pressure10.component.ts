import { Component, ElementRef } from '@angular/core';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ViewChild, ViewContainerRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import * as Highcharts from 'highcharts';
import HC_more from "highcharts/highcharts-more";
import { AlldataService } from '../alldata.service';
import { Subscription } from 'rxjs';
HC_more(Highcharts);
HC_more(Highcharts);

@Component({
  selector: 'app-pressure10',
  templateUrl: './pressure10.component.html',
  styleUrls: ['./pressure10.component.css']
})
export class Pressure10Component {

    zone50dmaentrypoint3date:any;
    zone50dmaentrypoint3pressure:any;
    zone50dmaentrypoint3ph:any;
    zone50dmaentrypoint3conductivity:any;
    zone50dmaentrypoint3chlorine:any;
    zone50dmaentrypoint3flow:any;
    zone50dmaentrypoint3cumulative:any;
    zone50dmaentrypoint3perday:any;

  Highcharts: typeof Highcharts = Highcharts;
  updateFlag = false;

  pressure:any;
  flow:any;


  public options12: any = {
    title: {
      // text: 'Flow vs Pressure',
      text: '𝗙𝗹𝗼𝘄 𝘃𝘀 𝗣𝗿𝗲𝘀𝘀𝘂𝗿𝗲',
      align: 'left'
    },
    yAxis: {
      title: {
        text: 'Pressure Difference (bar)'
      }
    },
    xAxis: {
      title: {
        text: 'Mass Flow Rate (m3/s)'
      },
      accessibility: {
        rangeDescription: 'Range: 10 to 30'
      }
    },
    legend: {
      layout: 'vertical',
      align: 'right',
      verticalAlign: 'middle'
    },
    plotOptions: {
      series: {
        label: {
          connectorAllowed: false
        },
        pointStart: 10,
        marker: {
          fillColor: '#90ED7D'
        }
      }
    },
    series: [
      {
        name: 'Pressure vs Flow',
        data: [] // Initialize as an empty array
      }
    ],
    responsive: {
      rules: [{
        condition: {
          maxWidth: 500
        },
        chartOptions: {
          legend: {
            layout: 'horizontal',
            align: 'center',
            verticalAlign: 'bottom'
          }
        }
      }]
    },
    credits: {
      enabled: false
    }
  };


  zone50dmaentrypoint3data:any
  zone50dmaentrypoint3RC10data:any;
  private subscriptions: Subscription = new Subscription();

  constructor(private http:HttpClient,private route: ActivatedRoute,private dataService:  AlldataService){
    this.dataService.initializeDataFetching();
  }



  ngOnInit() {



    const zone50Dma3Rc10Subscription = this.dataService.zone50DmaEntryPoint3Rc10Data$.subscribe(
      updatedData => {
        this.zone50dmaentrypoint3RC10data = updatedData;
 
      
      }
    );


       // Subscription for Zone 50 DMA Entry Point 3 data
       const zone50Dma3Subscription = this.dataService.zone50DmaEntryPoint3Data$.subscribe(
        updatedData => {
          this.zone50dmaentrypoint3data = updatedData;

          this.update1();
        }
      );
      this.subscriptions.add(zone50Dma3Subscription);
      this.subscriptions.add(zone50Dma3Rc10Subscription);

  }
  ngOnDestroy() {
    // Unsubscribe from all subscriptions
    this.subscriptions.unsubscribe();
  }

update1() {
  if (!this.zone50dmaentrypoint3RC10data || this.zone50dmaentrypoint3RC10data.length === 0) {

    return;
  }

  // Extract all pressure and flow values from zone50elsrRc10data
  const pressureFlowData = this.zone50dmaentrypoint3RC10data.map((item: any) => {
    const pressure = Number(item.pressure); // Convert pressure to number
    const flow = Number(item.flow);         // Convert flow to number
    return [flow, pressure]; // x-axis: flow, y-axis: pressure
  });

  // Update the series with all values (keep appending all values to the series data)
  this.options12.series[0].data = pressureFlowData;

  // Set the flag to indicate that the chart has been updated
  this.updateFlag = true;
}

}
