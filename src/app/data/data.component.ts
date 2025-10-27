import { Component, ElementRef } from '@angular/core';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ViewChild, ViewContainerRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import * as AWS from 'aws-sdk';
import * as Highcharts from 'highcharts';
import HC_more from "highcharts/highcharts-more";
@Component({
  selector: 'app-data',
  templateUrl: './data.component.html',
  styleUrls: ['./data.component.css']
})
export class DataComponent {

  public value1:any;
  Highcharts: typeof Highcharts = Highcharts;
  updateFlag = false;

  // date1 :any;
  // pressure1:any;

  Pressure!:any;
  pressurerandom:any;
  pH:any;
  phrandom:any;
  Conductivity:any;
  Conductivityrandom:any;
  Chlorine:any= 4;
  Flow:any;
  Flowrandom:any;
  Cumulative:any;
  Cumulativerandom:any;
  Perday:any;
  Perdayrandom:any;
  time:any;

  // Flowrate:number=100;
  // Total:number=10000;
  // Cond:number=100;
  // Turbidity:number=1000;

  constructor(private http:HttpClient,private route: ActivatedRoute){}
  public options11: any = {

    chart: {
        type: 'line',
  
    },
    title: {
        text: 'Pressure'
    },
    // subtitle: {
    //     text: 'Source: ' +
    //         '<a href="https://en.wikipedia.org/wiki/List_of_cities_by_average_temperature" ' +
    //         'target="_blank">Wikipedia.com</a>'
    // },
    xAxis: {
        categories: ['L1', 'L2', 'L3', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    },
    yAxis: {
        title: {
            text: 'pressure (pa)'
        }
    },
    plotOptions: {
        line: {
            dataLabels: {
                enabled: true
            },
            enableMouseTracking: false
        }
    },
  
  credits: {
      enabled: false // This hides the Highcharts logo
  },
    series: [
      {
        name: 'Pressure',
        data: [10,16.0, 18.2, 23.1, 27.9, 32.2, 36.4, 39.8, 38.4, 35.5, 29.2,
            22.0, 17.8]
    },
    
    // {
    //     name: 'Tallinn',
    //     data: [-2.9, -3.6, -0.6, 4.8, 10.2, 14.5, 17.6, 16.5, 12.0, 6.5,
    //         2.0, -0.9]
    // }
  ]
  };
  // public options12:any={


  //     title: {
  //         text: 'Flow vs Pressure',
  //         align: 'left'
  //     },
  
  //   //   subtitle: {
  //   //       text: 'By Job Category. Source: <a href="https://irecusa.org/programs/solar-jobs-census/" target="_blank">IREC</a>.',
  //   //       align: 'left'
  //   //   },
  
  //     yAxis: {
  //         title: {
  //             text: 'pressure diffrence (bar)'
  //         },
 
  //     },
  
  //     xAxis: {
  //       title: {
  //           text: 'Mass flow rate(Kg/hr)'
  //       },
  //         accessibility: {
  //             rangeDescription: 'Range: 10 to 30'
  //         }
  //     },
  
  //     legend: {
  //         layout: 'vertical',
  //         align: 'right',
  //         verticalAlign: 'middle'
  //     },
  
  //     plotOptions: {
  //         series: {
  //             label: {
  //                 connectorAllowed: false
  //             },
  //             pointStart: 10
  //         }
  //     },
  
  //     series: [{
  //         name: 'Straight with Water',
  //         data: [13,17,21,27]
  //     }, {
  //       name: 'Straight with SiO2',
  //       data: [22,27,23,20]
  //     }, {
  //       name: 'Straight with Al2O3',
  //       data: [11,17,24,30]
  //     }, {
  //       name: 'Oblique with Water',
  //       data: [6,12,28,24]
  //     }, {
  //       name: 'Oblique with SiO2',
  //       data: [22,13,18,7]
  //     },{
  //       name: 'Oblique with Al2O3',
  //       data: [5,14,16,24]
  //     },
  //   ],
  
  //     responsive: {
  //         rules: [{
  //             condition: {
  //                 maxWidth: 500
  //             },
  //             chartOptions: {
  //                 legend: {
  //                     layout: 'horizontal',
  //                     align: 'center',
  //                     verticalAlign: 'bottom'
  //                 }
  //             }
  //         }]
  //     }
  
  
  
  // }
  public options12: any = {
    title: {
        text: 'Flow vs Pressure',
        align: 'left'
    },
    yAxis: {
        title: {
            text: 'pressure difference (bar)'
        }
    },
    xAxis: {
        title: {
            text: 'Mass flow rate(m3/s)'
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
            name:'Pressure', // You can change the series name accordingly
            data: [
                // [Flow, Pressure] for each data point
                // [15, 17],
                // [10, 13],
                // [20, 21],
                // [25, 27]
            ]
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
        enabled: false // Disable Highcharts logo
    }
};
public voltagechart: any = {
  chart: {
    type: 'line',
},
  title: {
      text: 'Pressure',
      align: 'left'
  },
  yAxis: {
      title: {
          text: 'Pressure'
      }
  },
  xAxis: [{
      title: {
        text: 'Time'
    },
      categories: [], // Empty initially
      crosshair: true
  }],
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
          // pointStart: 2010
      }
  },
  series: [{
      name: 'Pressure',
      data: [] // Empty initially
  }],
  responsive: {
      rules: [{
          condition: {
              maxWidth: 100000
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
//   public options12:any={


//     title: {
//         text: 'Flow vs Pressure',
//         align: 'left'
//     },

//   //   subtitle: {
//   //       text: 'By Job Category. Source: <a href="https://irecusa.org/programs/solar-jobs-census/" target="_blank">IREC</a>.',
//   //       align: 'left'
//   //   },

//     yAxis: {
//         title: {
//             text: 'pressure diffrence (bar)'
//         },

//     },

//     xAxis: {
//       title: {
//           text: 'Mass flow rate(Kg/hr)'
//       },
//         accessibility: {
//             rangeDescription: 'Range: 10 to 30'
//         }
//     },

//     legend: {
//         layout: 'vertical',
//         align: 'right',
//         verticalAlign: 'middle'
//     },

//     plotOptions: {
//         series: {
//             label: {
//                 connectorAllowed: false
//             },
//             pointStart: 10
//         }
//     },

//     series: [
//       {
//         name: 'Straight with Water',
//         data: [13,17,21,27]
//     },
//     //  {
//     //   name: 'Straight with SiO2',
//     //   data: [22,27,23,20]
//     // },
//     //  {
//     //   name: 'Straight with Al2O3',
//     //   data: [11,17,24,30]
//     // },
//     //  {
//     //   name: 'Oblique with Water',
//     //   data: [6,12,28,24]
//     // }, 
//     // {
//     //   name: 'Oblique with SiO2',
//     //   data: [22,13,18,7]
//     // },
//     // {
//     //   name: 'Oblique with Al2O3',
//     //   data: [5,14,16,24]
//     // },
//   ],

//     responsive: {
//         rules: [{
//             condition: {
//                 maxWidth: 500
//             },
//             chartOptions: {
//                 legend: {
//                     layout: 'horizontal',
//                     align: 'center',
//                     verticalAlign: 'bottom'
//                 }
//             }
//         }]
//     }



// }
  ngOnInit() {

// this.exportexcel1();
// this.pressure();
// this.startUpdatingPressure1();
this.startUpdatingPressure2();
this.startUpdatingPressure3();
this.startUpdatingPressure4();
this.startUpdatingPressure5();
this.startUpdatingPressure6();
// this.updatevoltage();
// setInterval(()=>{
//     this.updatevoltage();
// },30000)
this.flow();
    
setInterval(()=>{
    
},30000)

  }
  startUpdatingPressure1() {
    this.Pressure = this.getRandomPressure1(); // Directly update Pressure
  }
  
  getRandomPressure1(): number {
    const randomValue = Math.random() * (2 - 1) + 1;
    return parseFloat(randomValue.toFixed(3)); // Round to 3 decimal places
  }
  
  startUpdatingPressure2() {
    // pH:any;
    // phrandom:any;
    this.phrandom = setInterval(() => {
      this.pH = this.getRandomPressure2();
    }, 1000); // Update every 1 second
  }
  getRandomPressure2(): number {
    const randomValue = Math.random() * (7.8 - 7.5) + 7.5;
    return parseFloat(randomValue.toFixed(3)); // Round to 1 decimal place
  }
  startUpdatingPressure3() {

    this.Conductivityrandom= setInterval(() => {
      this.Conductivity = this.getRandomPressure3();
    }, 1000); // Update every 1 second
  }

  getRandomPressure3(): number {
    const randomValue = Math.random() * (500 - 200) + 200;
    return parseFloat(randomValue.toFixed(3)); // Round to 1 decimal place
  }
  startUpdatingPressure4() {
    // Flow:any;
    // Flowrandom:any;
    this.Flowrandom = setInterval(() => {
      this.Flow = this.getRandomPressure4();
    }, 1000); // Update every 1 second
  }

  getRandomPressure4(): number {
    const randomValue = Math.random() * (30 - 28) + 28;
    return parseFloat(randomValue.toFixed(3)); // Round to 1 decimal place
  }
  startUpdatingPressure5() {
    // Cumulative:any;
    // Cumulativerandom:any;
    this.Perdayrandom = setInterval(() => {
      this.Perday= this.getRandomPressure5();
    }, 1000); // Update every 1 second
  }

  getRandomPressure5(): number {
    const randomValue = Math.random() * (9000 - 8500) + 8500;
    return parseFloat(randomValue.toFixed(3)); // Round to 1 decimal place
  }

  startUpdatingPressure6() {

    this.Cumulativerandom = setInterval(() => {
      this.Cumulative= this.getRandomPressure6();
      this.flow();
    }, 1000); // Update every 1 second
  }

  getRandomPressure6(): number {
    const randomValue = Math.random() * (320 - 300) + 300;
    return parseFloat(randomValue.toFixed(3)); // Round to 1 decimal place
  }
  async exportexcel1(){
    const s3 = new AWS.S3({

      accessKeyId: "",
      secretAccessKey: "",
     });
   const params = {
    // Bucket: "monitoringenergy",     //emsiotmumbai
    // Bucket: "ecoprotectiontiruppur", 
    Bucket: "ecotesting", 
    Key: "data",
    
     };
   return new Promise((resolve, reject) => {
     s3.createBucket({ 
        // Bucket: "ecoprotectiontiruppur",
        Bucket: "ecotesting",
    },  () => {
        s3.getObject(params,(err, data) => {
            if (err) {
                reject(err);
            } else {
  // Assuming 'data' contains the Uint8Array
  let getvalues: any = data.Body;
  
  
  // Convert Uint8Array to a string
  const jsonString: string = new TextDecoder().decode(getvalues);
  
  
  // Parse the JSON string
  const jsonData = JSON.parse(jsonString);

  // Get the test value from the JSON object
  const testValue = jsonData.Data;

  
  // Split the test value by space to separate timestamp and other values
  const [timestamp, valuesString] = testValue.split(' ');
  
  // Convert timestamp to a normal timestamp
  // const normalTimestamp = new Date(parseInt(timestamp) * 1000);
  
  
  const normalTimestamp = new Date(parseInt(timestamp) * 1000);
  
  const options: Intl.DateTimeFormatOptions = {
  month: 'short',
  day: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
  // timeZoneName: 'short'
  // timeZoneName: false
  };
  
  const formattedDate = normalTimestamp.toLocaleString('en-US', options);
  

  
  // Split the values by comma
  const values = valuesString.split(',');
  

  
  
  
  // Extract the first element and convert it to a number
  const firstValue = Number(values[0]);
  this.value1 = firstValue;
  
  const secondValue = Number(values[1]);
  const thirdValue = Number(values[2]);
  const fourthValue = Number(values[3]);
  const fifthValue = Number(values[4]);
   // Replace this with your fetched value
  
  // Update the data property of the series object
  
  // this.date1 = formattedDate
  //             this.pressure1 = firstValue
  //             this.pressure2 = secondValue
  //             this.pressure3 = thirdValue
  //             this.pressure4 = fourthValue
  //             this.pressure5 = fifthValue
  
  //              this.initMap();
 
  
  
  
              };
            }
        )});
         } );
  };

  async flow(){
    const s3 = new AWS.S3({
      accessKeyId: "",
      secretAccessKey: "",
     });
   const params = {
    Bucket: "ecotesting", 
    Key: "data17",
    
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
  
  const testValue = jsonData.modbus_ecotest17;
  
  
  const stringValue = testValue;
  const parts = stringValue.split(",");
  const numberValue0 = parseFloat(parts[0]); // Time

  // console.log(numberValue0)
  // this.Pressure = numberValue0
  // const timestamp = value; // Your timestamp in seconds
const timestamp = numberValue0; // Your input timestamp

const date = new Date(timestamp * 1000); // Convert to milliseconds
const hours = date.getHours() % 12 || 12; // Get hours in 12-hour format
const period = date.getHours() >= 12 ? 'PM' : 'AM'; // Determine AM or PM
const formattedHours = hours.toString().padStart(2, '0'); // Ensure 2-digit format
const minutes = date.getMinutes().toString().padStart(2, '0'); // Ensure 2-digit format
const seconds = date.getSeconds().toString().padStart(2, '0'); // Ensure 2-digit format

const formattedTime = `${formattedHours}:${minutes}:${seconds} ${period}`;




this.time=formattedTime;

const str = formattedTime;
const num = parseInt(str, 20);



  // const numberValue1 = parseFloat(parts[1]); // Pressure
  // this.Pressure = numberValue1
//   console.log(typeof this.Pressure)
//   const numberValue2 = parseFloat(parts[2]); // pH
//   this.pH = numberValue2
//   const numberValue3 = parseFloat(parts[3]); // Conductivity
//   this.Conductivity = numberValue3
//   const numberValue4 = parseFloat(parts[4]); // Chlorine
//   this.Chlorine = numberValue4
//   const numberValue5 = parseFloat(parts[5]); // Flow
//   this.Flow =numberValue5
//   const numberValue6 = parseFloat(parts[6]); // Per day 
//   this.Cumulative = numberValue6 
//   const numberValue7 = parseFloat(parts[7]); // Cumulative
//   this.Perday = numberValue7
  // console.log('its not ok')
          //  this.update1();
          this.startUpdatingPressure1();
           this.updatevoltage();
          //  console.log('its ok')
              };
            }
        )});
         } );
  }
  // update1() {

  //   // const updatedPressureData = this.Pressure.concat(this.options12.series[0].data.map((item: any[]) => item[1])).slice(-5);
  //   // const updatedFlowData = this.Flow.concat(this.options12.series[0].data.map((item: any[]) => item[0])).slice(-5);
  //   // this.options12.series[0].data = updatedPressureData.map((pressure: any, index: string | number) => [updatedFlowData[index], pressure]);
    
  
  //   const newData = this.Pressure;
  //   const seriesData = this.options12.series[0].data.concat(newData);
  //   this.options12.series[0].data = seriesData.slice(-10);

  //   this.updateFlag = true;
  // }
//   update1() {
//     // Assuming 'this.Pressure' and 'this.Flow' contain the most recent pressure and flow data respectively

//     // Convert single number values to arrays
//     const newData = [[this.Flow, this.Pressure]];

//     // Concatenate the new data with the existing data in the series
//     const seriesData = this.options12.series[0].data.concat(newData);

//     // Keep only the most recent 10 values
//     this.options12.series[0].data = seriesData.slice(-10);

//     // Set the flag to indicate that the chart has been updated
//     this.updateFlag = true;
// }



updatevoltage() {
  const newDatas3 = [this.Pressure];
  // Check if the series data exists
  if (this.voltagechart.series && this.voltagechart.series[0] && this.voltagechart.series[0].data) {
    const seriesDatas3 = this.voltagechart.series[0].data.concat(newDatas3);
    this.voltagechart.series[0].data = seriesDatas3.slice(-10); // Keep last 10 entries
  } else {
    // Initialize the series data if it doesn't exist
    this.voltagechart.series[0].data = newDatas3;
  }

  const newData3 = this.time;

  // Check if xAxis categories exist
  if (this.voltagechart.xAxis && this.voltagechart.xAxis[0] && this.voltagechart.xAxis[0].categories) {
    const seriesData3 = this.voltagechart.xAxis[0].categories.concat(newData3);
    this.voltagechart.xAxis[0].categories = seriesData3.slice(-10); // Keep last 10 entries
  } else {
    // Initialize the categories if they don't exist
    this.voltagechart.xAxis[0].categories = [newData3];
  }

  this.updateFlag = true;
}



startUpdatingTime() {
    setInterval(() => {

    }, 1000); // Update every 1 second
  }
  
  getFormattedTime(): string {
    const now = new Date();
    
    const month = now.getMonth() + 1; // Months are 0-based in JS
    const day = now.getDate();
    const year = now.getFullYear().toString().slice(-2); // Get last two digits of the year
  
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
  
    hours = hours % 12 || 12; // Convert 24-hour to 12-hour format
  
    return `${month}/${day}/${year} ${hours}.${minutes}${ampm}`;
  }
  
  
// updatevoltage() {
// console.log(this.Pressure)
// console.log(this.time)
//   // Push new data point to series data array
//   this.voltagechart.series[0].data.push(this.Pressure);
  
//   // Push new category to xAxis categories array
//   this.voltagechart.xAxis[0].categories.push(this.time);

//   // Keep only the last 10 data points
//   if (this.voltagechart.series[0].data.length > 10) {
//       this.voltagechart.series[0].data = this.voltagechart.series[0].data.slice(-10);
//   }
  
//   // Keep only the last 10 categories
//   if (this.voltagechart.xAxis[0].categories.length > 10) {
//       this.voltagechart.xAxis[0].categories = this.voltagechart.xAxis[0].categories.slice(-10);
//   }

//   // Set updateFlag to trigger the chart update
//   this.updateFlag = true;
// }
}


