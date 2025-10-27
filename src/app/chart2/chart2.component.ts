import { Component} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import * as Highcharts from 'highcharts';
import HC_more from "highcharts/highcharts-more";
import { AlldataService } from '../alldata.service';
import { Subscription } from 'rxjs';
HC_more(Highcharts);

@Component({
  selector: 'app-chart2',
  templateUrl: './chart2.component.html',
  styleUrls: ['./chart2.component.css']
})
export class Chart2Component {
    zone50esrdate:any;
    zone50esrpressure:any;
    zone50esrflow:any;
  Highcharts: typeof Highcharts = Highcharts;
  updateFlag = false;
  public subscriptions: Subscription = new Subscription();
  zone50elsrdata: any;
  zone50elsrRc10data:any;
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
  constructor(private http:HttpClient,private route: ActivatedRoute,private dataService:  AlldataService){
    this.dataService.initializeDataFetching();
  }
ngOnInit() {
      const zone50EsrRc10Subscription = this.dataService.zone50EsrRc10Data$.subscribe(
      updatedData => {
        this.zone50elsrRc10data = updatedData;
      }
    );
  const zone50EsrSubscription = this.dataService.zone50EsrData$.subscribe(
    updatedData => {
      this.zone50elsrdata = updatedData;
      this.update1();
    }
  );

  this.subscriptions.add(zone50EsrSubscription);
  this.subscriptions.add(zone50EsrRc10Subscription);
  }
  
  ngOnDestroy() {
    this.subscriptions.unsubscribe();
  }

update1() {
  if (!this.zone50elsrRc10data || this.zone50elsrRc10data.length === 0) {
    return;
  }
  // Extract all pressure and flow values from zone50elsrRc10data
  const pressureFlowData = this.zone50elsrRc10data.map((item: any) => {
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