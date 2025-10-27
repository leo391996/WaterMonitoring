import { Component, ViewChild } from '@angular/core';
import { trigger, transition, style, animate } from '@angular/animations';
import * as AWS from 'aws-sdk';
import * as Highcharts from 'highcharts';
import HC_more from "highcharts/highcharts-more";
HC_more(Highcharts);
import {
  ApexNonAxisChartSeries,
  ApexPlotOptions,
  ApexChart,
  ApexLegend,
  ApexResponsive,
  ChartComponent
} from "ng-apexcharts";
import { Subscription } from 'rxjs';
import { AlldataService } from '../alldata.service';
export type ChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  colors: string[];
  legend: ApexLegend;
  plotOptions: ApexPlotOptions;
  responsive: ApexResponsive[];
};
@Component({
  selector: 'app-dashboard1',
  templateUrl: './dashboard1.component.html',
  styleUrls: ['./dashboard1.component.css'],
  animations: [
    trigger('fadeInAnimation', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms', style({ opacity: 1 })),
      ]),
    ]),
  ],   
})

export class Dashboard1Component {
  

  Pressure!:number;
  intervalId1:any;
  TotalFlow!:number;
  intervalId2:any;

  progressValues1: any = [41];
  progressValues2: any = [42];
  progressValues3: any = [43];



  Pressure1:number=10;
  Pressure2:number=20;
  Pressure3:number=30;
  Pressure4:number=40;
  Pressure5:number=50;
  Pressure6:number=60;
  Pressure7:number=70;

  TotalFlow1:number=15;
  TotalFlow2:number=25;
  TotalFlow3:number=35;
  TotalFlow4:number=45;
  TotalFlow5:number=55;
  TotalFlow6:number=65;
  TotalFlow7:number=75;

  public chartOptions!: ChartOptions;

  Highcharts: typeof Highcharts = Highcharts;
  updateFlag = false;

  @ViewChild("chart") chart!: Dashboard1Component;





  selectedProgress1: number | null = null; // Store the selected progress bar value
  selectedProgress2: number | null = null; // Store the selected progress bar value
  selectedProgress3: number | null = null; // Store the selected progress bar value
  zone50elsrdata: any;
  zone50elsrRc10data: any;
  zone50dmaentrypoint3data:any;
  zone50dmaentrypoint2data:any;
  zone50dmaentrypoint1data:any;
  zone50datalogger6data:any;
  zone50insidedma6data:any;
  zone50dmaentrypoint1RC10data:any
  zone50dmaentrypoint2RC10data:any
  zone50dmaentrypoint3RC10data:any


  private subscriptions: Subscription = new Subscription();



  constructor(private dataService:  AlldataService) {
    this.dataService.initializeDataFetching();
    this.chartOptions = {
      series: [76, 67, 61, 90,77,82,30],
      chart: {
        height: 390,
        type: "radialBar"
      },
      plotOptions: {
        radialBar: {
          offsetY: 0,
          startAngle: 0,
          endAngle: 270,
          hollow: {
            margin: 5,
            size: "30%",
            background: "transparent",
            image: undefined
          },
          dataLabels: {
            name: {
              show: false
            },
            value: {
              show: false
            }
          }
        }
      },

      colors: ["#1ab7ea", "#0084ff", "#39539E", "#0077B5"],
      labels: ["DMA -1", "DMA -2", "DMA -3", "DMA -4","DMA -5", "DMA -6", "DMA -7",],
      legend: {
        show: true,
        floating: true,
        fontSize: "16px",
        position: "left",
        offsetX: 50,
        offsetY: 10,
        labels: {
          useSeriesColors: true
        },
        itemMargin: {
          horizontal: 3
        }
      },

      responsive: [
        {
          breakpoint: 480,
          options: {
            legend: {
              show: false
            }
          }
        },

      ],

    };
  }
  ngOnInit() {

const zone50Dma1Rc10Subscription = this.dataService.zone50DmaEntryPoint1Rc10Data$.subscribe(
  updatedData => {
    this.zone50dmaentrypoint1RC10data = updatedData;

  
  }
);
const zone50Dma2Rc10Subscription = this.dataService.zone50DmaEntryPoint2Rc10Data$.subscribe(
  updatedData => {
    this.zone50dmaentrypoint2RC10data = updatedData;

  
  }
);
const zone50Dma3Rc10Subscription = this.dataService.zone50DmaEntryPoint3Rc10Data$.subscribe(
  updatedData => {
    this.zone50dmaentrypoint3RC10data = updatedData;

  
  }
);

    const zone50EsrSubscription = this.dataService.zone50EsrData$.subscribe(
      updatedData => {
        this.zone50elsrdata = updatedData;

        // this.initMap();
      }
    );


        // Subscription for Zone 50 DMA Entry Point 3 data
        const zone50Dma3Subscription = this.dataService.zone50DmaEntryPoint3Data$.subscribe(
          updatedData => {
            this.zone50dmaentrypoint3data = updatedData;

            // this.update1();
            //  this.progressValues1 = this.zone50dmaentrypoint3data?.pressure;
             let data  = this.zone50dmaentrypoint3data?.flow;
             let data1  = Number(data)
             this.progressValues3 = [data1]
             
             this.onProgressBarClick3(0);
          }
        );

        const zone50Dma2Subscription = this.dataService.zone50DmaEntryPoint2Data$.subscribe(
          updatedData => {
            this.zone50dmaentrypoint2data = updatedData;

            // this.update1();
            //  this.progressValues1 = this.zone50dmaentrypoint3data?.pressure;
             let data  = this.zone50dmaentrypoint2data?.flow;
             let data2  = Number(data)
             this.progressValues2 = [data2]
           
             this.onProgressBarClick2(0);
          }
        );

        const zone50Dma1Subscription = this.dataService.zone50DmaEntryPoint1Data$.subscribe(
          updatedData => {
            this.zone50dmaentrypoint1data = updatedData;


            //  this.progressValues1 = this.zone50dmaentrypoint3data?.pressure;
             let data  = this.zone50dmaentrypoint1data?.flow;
             let data3  = Number(data)
             this.progressValues1 = [data3]
          
             this.onProgressBarClick1(0);
          }
        );

















    

        const zone50DataLogger6Subscription = this.dataService.zone50DataLogger6Data$.subscribe(
          updatedData => {
            this.zone50datalogger6data = updatedData;

            // this.initMap(); // Perform actions specific to DMA data
          }
        );


        const zone50insidedama6Subscription = this.dataService.zone50InsideDma6Data$.subscribe(
          updatedData => {
            this.zone50insidedma6data = updatedData;
           





           // Simulate new data update
const dma1Flow =Number(this.zone50dmaentrypoint1data?.cumulative)
const dma2Flow = Number(this.zone50dmaentrypoint2data?.cumulative)
const dma3Flow = Number(this.zone50dmaentrypoint3data?.cumulative)
this.update1();
this.update2();
// Update the pie chart
this.updatePieChartData(dma1Flow, dma2Flow, dma3Flow);
            // Perform actions specific to DMA data
            // this.initMap(); 
          }
        );
  
    // Add subscriptions to the list
    this.subscriptions.add(zone50EsrSubscription);
    // this.subscriptions.add(zone50EsrRc10Subscription);
    this.subscriptions.add(zone50Dma3Subscription);
    this.subscriptions.add(zone50Dma2Subscription);
    this.subscriptions.add(zone50Dma1Subscription);
    this.subscriptions.add(zone50DataLogger6Subscription);
    this.subscriptions.add(zone50insidedama6Subscription);
    this.subscriptions.add(zone50Dma1Rc10Subscription);
    this.subscriptions.add(zone50Dma2Rc10Subscription);
    this.subscriptions.add(zone50Dma3Rc10Subscription);
    // setInterval(async () => {

    //       // await this.dmazone50dataentypoint1(); // Fetch data and update the map
    //       await this.fetchAllObjects();

    // }, 60000); // Call every second
  

    // this.flow();
    
    // setInterval(()=>{
    //   this.flow();
    // },30000)
// this.exportexcel1();
// this.pressure();
this. startUpdatingPressure1();
this. startUpdatingPressure2();
  }
  ngOnDestroy() {
    // Unsubscribe from all subscriptions
    this.subscriptions.unsubscribe();
  }


  // Function to handle progress bar click
  onProgressBarClick3(index: number): void {

    this.selectedProgress3 = this.progressValues3[index]; // Assign clicked progress value

  }
  onProgressBarClick2(index: number): void {

    this.selectedProgress2 = this.progressValues2[index]; // Assign clicked progress value

  }
  onProgressBarClick1(index: number): void {

    this.selectedProgress1 = this.progressValues1[index]; // Assign clicked progress value

  }
  

  // // Optional function to dynamically set the gradient
  // getGradient(index: number): string {
  //   const colors = ['#ff0000', '#00ff00', '#0000ff', '#ff00ff'];
  //   return colors[index % colors.length];
  // }











  startUpdatingPressure1() {
    // Pressure:number=90;
    // intervalId1:any;
    // TotalFlow:number=3000;
    // intervalId2:any;
  
    this.intervalId1 = setInterval(() => {
      this.Pressure = this.getRandomPressure1();
    }, 1000); // Update every 1 second
  }

  getRandomPressure1(): number {
    const randomValue = Math.random() * (2 - 1) + 1;
    return parseFloat(randomValue.toFixed(3)); // Round to 1 decimal place
  }
  startUpdatingPressure2() {
    // Pressure:number=90;
    // intervalId1:any;
    // TotalFlow:number=3000;
    // intervalId2:any;
  
    this.intervalId2 = setInterval(() => {
      this.TotalFlow = this.getRandomPressure2();
    }, 1000); // Update every 1 second
  }

  getRandomPressure2(): number {
    const randomValue = Math.random() * (300 - 280) + 280;
    return parseFloat(randomValue.toFixed(3)); // Round to 1 decimal place
  }


  public options12: any = {
    title: {
        text: '𝐅𝐥𝐨𝐰 𝐯𝐬 𝐏𝐫𝐞𝐬𝐬𝐮𝐫𝐞',
        align: 'left'
    },
    yAxis: {
        title: {
            text: ' Mass flow rate(m3/s)'
        }
    },
    xAxis: {
        title: {
            text: 'pressure difference (bar)'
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
            // Set marker color to red
            marker: {
                fillColor: '#90ED7D'
            }
        }
    },
    series: [
        {
            name: 'DMA -1',
            data: []
        },
        {
            name: 'DMA -2',
            data: []
        },
        {
            name: 'DMA -3',
            data: []
        },
        // {
        //     name: 'DMA -4',
        //     data: []
        // },
        // {
        //     name: 'DMA -5',
        //     data: []
        // },
        // {
        //     name: 'DMA -6',
        //     data: []
        // },
        // {
        //     name: 'DMA -7',
        //     data: []
        // },
  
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
        enabled: false // Disable Highcharts logo
    }
};

  // getGradient(index: number): string {
  //   // Define gradient colors based on index or any other logic
  //   if (index % 2 === 0) {
  //     // return 'linear-gradient(-45deg, #23a6d5, #23d5ab)';
  //     return 'linear-gradient(-45deg, #8E84FF, #2DE7C5)';
  //   } else {
  //     return 'linear-gradient(-45deg, #ee7752, #e73c7e)';
  //   }
  // }

  getGradient(index: number): string {
    // Define gradient colors based on index or any other logic
    if (index % 2 === 0) {
      // return 'linear-gradient(-45deg, #23a6d5, #23d5ab)';
      return 'linear-gradient(-45deg, #8E84FF, #2DE7C5)';
    } else {
      return 'linear-gradient(-45deg, #ee7752, #e73c7e)';
    }
  }
  public options:any = {
    chart: {
      type: 'pie',
      plotShadow: false,
    },
    title: {
      text: '𝐏𝐞𝐫 𝐃𝐚𝐲 𝐖𝐚𝐭𝐞𝐫 𝐅𝐥𝐨𝐰',
      align: 'left',
    },
    tooltip: {
      pointFormat: '{series.name}: <b>{point.y} m3</b>', // Shows actual value, not percentage
    },
    accessibility: {
      point: {
        valueSuffix: 'm3',
      },
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: 'pointer',
        dataLabels: {
          enabled: true,
          format: '<b>{point.name}</b>: {point.y} m3', // Shows actual value, not percentage
          connectorColor: 'silver',
        },
      },
    },
    series: [
      {
        type: 'pie',
        name: 'Water Flow',
        innerSize: '80%',
        data: [
          { name: 'DMA -1', y: 100 },
          { name: 'DMA -2', y: 11.84 },
          { name: 'DMA -3', y: 18.34 },
        ],
      },
    ],
    credits: {
      enabled: false,
    },
  };
  public options11: any = {
    chart: {
      type: 'pie',
      plotShadow: false,
    },
    title: {
      text: '𝐎𝐯𝐞𝐫𝐚𝐥𝐥 𝐓𝐨𝐭𝐚𝐥 𝐅𝐥𝐨𝐰',
      align: 'left',
    },
    tooltip: {
      headerFormat: '',
      pointFormat: '<span style="color:{point.color}">\u25CF</span> <b> {point.name}</b><br/>' +
        'Water (m3): <b>{point.y}</b><br/>',
    },
    series: [
      {
        minPointSize: 10,
        innerSize: '20%',
        zMin: 0,
        name: 'Flow',
        borderRadius: 5,
        data: [], // Initially empty, will be populated dynamically
        // colors: [
        //   '#4caefe',
        //   '#3dc3e8',
        //   '#2dd9db',
        // ],
      },
    ],
    credits: {
      enabled: false,
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: 'pointer',
        dataLabels: {
          enabled: true,
          format: '<b>{point.name}</b>: {point.y} m3', // Shows actual value, not percentage
          connectorColor: 'silver',
        },
      },
    },
  };
  
  
  async flow(){
    const s3 = new AWS.S3({
      accessKeyId: "",
      secretAccessKey: "",
     });
   const params = {
    Bucket: "ecotesting", 
    Key: "data20",
    
     };
   return new Promise((resolve, reject) => {
     s3.createBucket({ 
        Bucket: "ecotesting",
    },  () => {
        s3.getObject(params,(err, data) => {
            if (err) {
                reject(err);
            } else {
  let getvalues: any = data.Body;
  
  // Convert Uint8Array to a string
  const jsonString: string = new TextDecoder().decode(getvalues);
  // Parse the JSON string
  const jsonData = JSON.parse(jsonString);
  // Get the test value from the JSON object

  const testValue = jsonData.modbus_ecotest20;
  
  
  const stringValue = testValue;
  const parts = stringValue.split(",");
  // this.Pressure1, this.TotalFlow1
 
  const numberValue1 = parseFloat(parts[1]); // Pressure
  this.Pressure1 = numberValue1
 
  const numberValue2 = parseFloat(parts[2]); // pH
  this.Pressure2 = numberValue2
  const numberValue3 = parseFloat(parts[3]); // Conductivity
  this.Pressure3 = numberValue3
  const numberValue4 = parseFloat(parts[4]); // Chlorine
  this.Pressure4 = numberValue4
  const numberValue5 = parseFloat(parts[5]); // Flow
  this.Pressure5 =numberValue5
  const numberValue6 = parseFloat(parts[6]); // Per day 
  this.Pressure6 = numberValue6 
  const numberValue7 = parseFloat(parts[7]); // Cumulative
  this.Pressure7 = numberValue7

  const numberValue8 = parseFloat(parts[8]); // Pressure
  this.TotalFlow1 = numberValue8
  const numberValue9 = parseFloat(parts[9]); // pH
  this.TotalFlow2 = numberValue9
  const numberValue10 = parseFloat(parts[10]); // Conductivity
  this.TotalFlow3 = numberValue10
  const numberValue11 = parseFloat(parts[11]); // Chlorine
  this.TotalFlow4 = numberValue11
  const numberValue12 = parseFloat(parts[12]); // Flow
  this.TotalFlow5 =numberValue12
  const numberValue13 = parseFloat(parts[13]); // Per day 
  this.TotalFlow6 = numberValue13
  const numberValue14 = parseFloat(parts[14]); // Cumulative
  this.TotalFlow7 = numberValue14

           this.update1();
              };
            }
        )});
         } );
  }


  update1() {
    // Ensure data from subscriptions is processed
    const dma1Data = this.zone50dmaentrypoint1RC10data || []; // Default to an empty array if null/undefined
    const dma2Data = this.zone50dmaentrypoint2RC10data || [];
    const dma3Data = this.zone50dmaentrypoint3RC10data || [];
  
    // Transform data to extract pressure and flow for all data points
    const dma1Points = dma1Data.map((item: any) => [
      Number(item.pressure || 0), // Default to 0 if pressure is null/undefined
      Number(item.flow || 0), // Default to 0 if flow is null/undefined
    ]);
    const dma2Points = dma2Data.map((item: any) => [
      Number(item.pressure || 0),
      Number(item.flow || 0),
    ]);
    const dma3Points = dma3Data.map((item: any) => [
      Number(item.pressure || 0),
      Number(item.flow || 0),
    ]);
  
    // Append new data to existing series data
    this.options12.series[0].data = [...(this.options12.series[0].data || []), ...dma1Points];
    this.options12.series[1].data = [...(this.options12.series[1].data || []), ...dma2Points];
    this.options12.series[2].data = [...(this.options12.series[2].data || []), ...dma3Points];
  
    // Trigger chart update
    this.updateFlag = true;
  }
  
  
  
  // update1() {

  //   let dma1pressure =Number(this.zone50dmaentrypoint1data?.pressure)
  //   let dma1flow = Number(this.zone50dmaentrypoint1data?.flow)

  //   let dma2pressure =Number(this.zone50dmaentrypoint2data?.pressure)
  //   let dma2flow = Number(this.zone50dmaentrypoint2data?.flow)

  //   let dma3pressure =Number(this.zone50dmaentrypoint3data?.pressure)
  //   let dma3flow = Number(this.zone50dmaentrypoint3data?.flow)

  //   const newData1 = [dma1pressure, dma1flow];
  //   const newData2 = [dma2pressure, dma2flow];
  //   const newData3 = [dma3pressure, dma3flow];
  //   // const newData4 = [this.Pressure4, this.TotalFlow4];
  //   // const newData5 = [this.Pressure5, this.TotalFlow5];
  //   // const newData6 = [this.Pressure6, this.TotalFlow6];
  //   // const newData7 = [this.Pressure7, this.TotalFlow7];
  
  //   // Update data for each series
  //   this.options12.series[0].data.push(newData1);
  //   this.options12.series[1].data.push(newData2);
  //   this.options12.series[2].data.push(newData3);
  //   // this.options12.series[3].data.push(newData4);
  //   // this.options12.series[4].data.push(newData5);
  //   // this.options12.series[5].data.push(newData6);
  //   // this.options12.series[6].data.push(newData7);
  
  //   // Keep only the most recent 10 values for each series
  //   this.options12.series.forEach((series: { data: string | any[]; }) => {
  //       series.data = series.data.slice(-5);
  //   });
  
  //   // Set the flag to indicate that the chart has been updated
  //   this.updateFlag = true;
  // }


  
  
  update2() {
    // Retrieve dynamic values
    let dma1Flow = Number(this.zone50dmaentrypoint1data?.perDay) || 0;
    let dma2Flow = Number(this.zone50dmaentrypoint2data?.perDay) || 0;
    let dma3Flow = Number(this.zone50dmaentrypoint3data?.perDay) || 0;

  
    // Prepare new data for the pie chart
    const newData = [
      { name: 'DMA -1', y: dma1Flow },
      { name: 'DMA -2', y: dma2Flow },
      { name: 'DMA -3', y: dma3Flow },
    ];
  
    // Update the chart's series data
    const chart = this.options.series[0] as Highcharts.SeriesPieOptions;
    chart.data = newData;
  
    // Set update flag to refresh the chart
    this.updateFlag = true;
  }


  updatePieChartData(dma1Flow: number, dma2Flow: number, dma3Flow: number) {

  
    // Prepare new data for the pie chart
    const newData = [
      { name: 'DMA - 1', y: dma1Flow },
      { name: 'DMA - 2', y: dma2Flow },
      { name: 'DMA - 3', y: dma3Flow },
    ];
  
    // Update the chart's series data
    const chartSeries = this.options11.series[0];
    chartSeries.data = newData;
  
    // Set update flag to refresh the chart if using in Angular with a Highcharts wrapper
    this.updateFlag = true;
  }
  
}
