import { Component } from '@angular/core';
import * as Highcharts from 'highcharts';
import HC_more from "highcharts/highcharts-more";
import { AlldataService } from '../alldata.service';
import { Subscription } from 'rxjs';
HC_more(Highcharts);
HC_more(Highcharts);

@Component({
  selector: 'app-pressure6',
  templateUrl: './pressure6.component.html',
  styleUrls: ['./pressure6.component.css']
})
export class Pressure6Component {
    zone30dmaentrypoint6date:any;
    zone30dmaentrypoint6pressure:any;
    zone30dmaentrypoint6ph:any;
    zone30dmaentrypoint6conductivity:any;
    zone30dmaentrypoint6chlorine:any;
    zone30dmaentrypoint6flow:any;
    zone30dmaentrypoint6cumulative:any;
    zone30dmaentrypoint6perday:any;
  Highcharts: typeof Highcharts = Highcharts;
  updateFlag = false;
  pressure:any;
  flow:any;
  zone30dmaentrypoint6data:any
  zone30dmaentrypoint6RC10data:any;
  private subscriptions: Subscription = new Subscription();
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
  constructor(private dataService:  AlldataService){
    this.dataService.initializeDataFetching();
  }
  ngOnInit() {
    const zone30Dma6Rc10Subscription = this.dataService.zone30DmaEntryPoint6Rc10Data$.subscribe(
      updatedData => {
        this.zone30dmaentrypoint6RC10data = updatedData;
      }
    );
       // Subscription for Zone 50 DMA Entry Point 6 data
       const zone30Dma6Subscription = this.dataService.zone30DmaEntryPoint6Data$.subscribe(
        updatedData => {
          this.zone30dmaentrypoint6data = updatedData;
          this.update1();
        }
      );
      this.subscriptions.add(zone30Dma6Subscription);
      this.subscriptions.add(zone30Dma6Rc10Subscription);
  }
  ngOnDestroy() {
    // Unsubscribe from all subscriptions
    this.subscriptions.unsubscribe();
  }
update1() {
  if (!this.zone30dmaentrypoint6RC10data || this.zone30dmaentrypoint6RC10data.length === 0) {
    return;
  }
  // Extract all pressure and flow values from zone50elsrRc10data
  const pressureFlowData = this.zone30dmaentrypoint6RC10data.map((item: any) => {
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
