import {  Injectable } from '@angular/core';
import * as AWS from 'aws-sdk';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AlldataService {
  public zone30EsrDataSubject = new Subject<any>();
  public zone50EsrDataSubject = new Subject<any>();
  public zone30DmaEntryPoint1DataSubject = new Subject<any>();
  public zone30DmaEntryPoint2DataSubject = new Subject<any>();
  public zone30DmaEntryPoint3DataSubject = new Subject<any>();
  public zone30DmaEntryPoint4DataSubject = new Subject<any>();
  public zone30DmaEntryPoint5DataSubject = new Subject<any>();
  public zone30DmaEntryPoint6DataSubject = new Subject<any>();
  public zone30DmaEntryPoint7DataSubject = new Subject<any>();
  public zone50DmaEntryPoint3DataSubject = new Subject<any>();
  public zone50DmaEntryPoint2DataSubject = new Subject<any>();
  public zone50DmaEntryPoint1DataSubject = new Subject<any>();
  public zone30DataLogger13DataSubject = new Subject<any>();
  public zone30DataLogger12DataSubject = new Subject<any>();
  public zone30DataLogger11DataSubject = new Subject<any>();
  public zone30DataLogger10DataSubject = new Subject<any>();
  public zone30DataLogger9DataSubject = new Subject<any>();
  public zone30DataLogger8DataSubject = new Subject<any>();
  public zone30DataLogger7DataSubject = new Subject<any>();
  public zone30DataLogger6DataSubject = new Subject<any>();
  public zone30DataLogger5DataSubject = new Subject<any>();
  public zone30DataLogger4DataSubject = new Subject<any>();
  public zone30DataLogger3DataSubject = new Subject<any>();
  public zone30DataLogger2DataSubject = new Subject<any>();
  public zone30DataLogger1DataSubject = new Subject<any>();
  public zone50DataLogger7DataSubject = new Subject<any>();
  public zone50DataLogger6DataSubject = new Subject<any>();
  public zone50DataLogger5DataSubject = new Subject<any>();
  public zone50DataLogger4DataSubject = new Subject<any>();
  public zone50DataLogger3DataSubject = new Subject<any>();
  public zone50DataLogger2DataSubject = new Subject<any>();
  public zone50DataLogger1DataSubject = new Subject<any>();
  public zone30InsideDma13DataSubject = new Subject<any>();
  public zone30InsideDma12DataSubject = new Subject<any>();
  public zone30InsideDma11DataSubject = new Subject<any>();
  public zone30InsideDma10DataSubject = new Subject<any>();
  public zone30InsideDma9DataSubject = new Subject<any>();
  public zone30InsideDma8DataSubject = new Subject<any>();
  public zone30InsideDma7DataSubject = new Subject<any>();
  public zone30InsideDma6DataSubject = new Subject<any>();
  public zone30InsideDma5DataSubject = new Subject<any>();
  public zone30InsideDma4DataSubject = new Subject<any>();
  public zone30InsideDma3DataSubject = new Subject<any>();
  public zone30InsideDma2DataSubject = new Subject<any>();
  public zone30InsideDma1DataSubject = new Subject<any>();
  public zone50InsideDma6DataSubject = new Subject<any>();
  public zone50InsideDma5DataSubject = new Subject<any>();
  public zone50InsideDma4DataSubject = new Subject<any>();
  public zone50InsideDma3DataSubject = new Subject<any>();
  public zone50InsideDma2DataSubject = new Subject<any>();
  public zone50InsideDma1DataSubject = new Subject<any>();
  public zone30EsrRc10DataSubject  = new Subject<any>();
  public zone50EsrRc10DataSubject  = new Subject<any>();
  public zone50DmaEntryPoint1Rc10DataSubject   = new Subject<any>();
  public zone50DmaEntryPoint2Rc10DataSubject   = new Subject<any>();
  public zone50DmaEntryPoint3Rc10DataSubject   = new Subject<any>();
  public zone30DmaEntryPoint1Rc10DataSubject   = new Subject<any>();
  public zone30DmaEntryPoint2Rc10DataSubject   = new Subject<any>();
  public zone30DmaEntryPoint3Rc10DataSubject   = new Subject<any>();
  public zone30DmaEntryPoint4Rc10DataSubject   = new Subject<any>();
  public zone30DmaEntryPoint5Rc10DataSubject   = new Subject<any>();
  public zone30DmaEntryPoint6Rc10DataSubject   = new Subject<any>();
  public zone30DmaEntryPoint7Rc10DataSubject   = new Subject<any>();
  
  public zone30EsrData$ = this.zone30EsrDataSubject.asObservable();
  public zone50EsrData$ = this.zone50EsrDataSubject.asObservable();
  public zone30EsrRc10Data$ = this.zone30EsrRc10DataSubject.asObservable();
  public zone50EsrRc10Data$ = this.zone50EsrRc10DataSubject.asObservable();
  public zone30DmaEntryPoint7Data$ = this.zone30DmaEntryPoint7DataSubject.asObservable();
  public zone30DmaEntryPoint6Data$ = this.zone30DmaEntryPoint6DataSubject.asObservable();
  public zone30DmaEntryPoint5Data$ = this.zone30DmaEntryPoint5DataSubject.asObservable();
  public zone30DmaEntryPoint4Data$ = this.zone30DmaEntryPoint4DataSubject.asObservable();
  public zone30DmaEntryPoint3Data$ = this.zone30DmaEntryPoint3DataSubject.asObservable();
  public zone30DmaEntryPoint2Data$ = this.zone30DmaEntryPoint2DataSubject.asObservable();
  public zone30DmaEntryPoint1Data$ = this.zone30DmaEntryPoint1DataSubject.asObservable();
  public zone50DmaEntryPoint3Data$ = this.zone50DmaEntryPoint3DataSubject.asObservable();
  public zone50DmaEntryPoint2Data$ = this.zone50DmaEntryPoint2DataSubject.asObservable();
  public zone50DmaEntryPoint1Data$ = this.zone50DmaEntryPoint1DataSubject.asObservable();
  public zone50DmaEntryPoint1Rc10Data$ = this.zone50DmaEntryPoint1Rc10DataSubject.asObservable();
  public zone50DmaEntryPoint2Rc10Data$ = this.zone50DmaEntryPoint2Rc10DataSubject.asObservable();
  public zone50DmaEntryPoint3Rc10Data$ = this.zone50DmaEntryPoint3Rc10DataSubject.asObservable();
  public zone30DmaEntryPoint1Rc10Data$ = this.zone30DmaEntryPoint1Rc10DataSubject.asObservable();
  public zone30DmaEntryPoint2Rc10Data$ = this.zone30DmaEntryPoint2Rc10DataSubject.asObservable();
  public zone30DmaEntryPoint3Rc10Data$ = this.zone30DmaEntryPoint3Rc10DataSubject.asObservable();
  public zone30DmaEntryPoint4Rc10Data$ = this.zone30DmaEntryPoint4Rc10DataSubject.asObservable();
  public zone30DmaEntryPoint5Rc10Data$ = this.zone30DmaEntryPoint5Rc10DataSubject.asObservable();
  public zone30DmaEntryPoint6Rc10Data$ = this.zone30DmaEntryPoint6Rc10DataSubject.asObservable();
  public zone30DmaEntryPoint7Rc10Data$ = this.zone30DmaEntryPoint7Rc10DataSubject.asObservable();
  public zone30DataLogger13Data$ = this.zone30DataLogger13DataSubject.asObservable();
  public zone30DataLogger12Data$ = this.zone30DataLogger12DataSubject.asObservable();
  public zone30DataLogger11Data$ = this.zone30DataLogger11DataSubject.asObservable();
  public zone30DataLogger10Data$ = this.zone30DataLogger10DataSubject.asObservable();
  public zone30DataLogger9Data$ = this.zone30DataLogger9DataSubject.asObservable();
  public zone30DataLogger8Data$ = this.zone30DataLogger8DataSubject.asObservable();
  public zone30DataLogger7Data$ = this.zone30DataLogger7DataSubject.asObservable();
  public zone30DataLogger6Data$ = this.zone30DataLogger6DataSubject.asObservable();
  public zone30DataLogger5Data$ = this.zone30DataLogger5DataSubject.asObservable();
  public zone30DataLogger4Data$ = this.zone30DataLogger4DataSubject.asObservable();
  public zone30DataLogger3Data$ = this.zone30DataLogger3DataSubject.asObservable();
  public zone30DataLogger2Data$ = this.zone30DataLogger2DataSubject.asObservable();
  public zone30DataLogger1Data$ = this.zone30DataLogger1DataSubject.asObservable();
  public zone50DataLogger7Data$ = this.zone50DataLogger7DataSubject.asObservable();
  public zone50DataLogger6Data$ = this.zone50DataLogger6DataSubject.asObservable();
  public zone50DataLogger5Data$ = this.zone50DataLogger5DataSubject.asObservable();
  public zone50DataLogger4Data$ = this.zone50DataLogger4DataSubject.asObservable();
  public zone50DataLogger3Data$ = this.zone50DataLogger3DataSubject.asObservable();
  public zone50DataLogger2Data$ = this.zone50DataLogger2DataSubject.asObservable();
  public zone50DataLogger1Data$ = this.zone50DataLogger1DataSubject.asObservable();
  public zone30InsideDma13Data$ = this.zone30InsideDma13DataSubject.asObservable();
  public zone30InsideDma12Data$ = this.zone30InsideDma12DataSubject.asObservable();
  public zone30InsideDma11Data$ = this.zone30InsideDma11DataSubject.asObservable();
  public zone30InsideDma10Data$ = this.zone30InsideDma10DataSubject.asObservable();
  public zone30InsideDma9Data$ = this.zone30InsideDma9DataSubject.asObservable();
  public zone30InsideDma8Data$ = this.zone30InsideDma8DataSubject.asObservable();
  public zone30InsideDma7Data$ = this.zone30InsideDma7DataSubject.asObservable();
  public zone30InsideDma6Data$ = this.zone30InsideDma6DataSubject.asObservable();
  public zone30InsideDma5Data$ = this.zone30InsideDma5DataSubject.asObservable();
  public zone30InsideDma4Data$ = this.zone30InsideDma4DataSubject.asObservable();
  public zone30InsideDma3Data$ = this.zone30InsideDma3DataSubject.asObservable();
  public zone30InsideDma2Data$ = this.zone30InsideDma2DataSubject.asObservable();
  public zone30InsideDma1Data$ = this.zone30InsideDma1DataSubject.asObservable();
  public zone50InsideDma6Data$ = this.zone50InsideDma6DataSubject.asObservable();
  public zone50InsideDma5Data$ = this.zone50InsideDma5DataSubject.asObservable();
  public zone50InsideDma4Data$ = this.zone50InsideDma4DataSubject.asObservable();
  public zone50InsideDma3Data$ = this.zone50InsideDma3DataSubject.asObservable();
  public zone50InsideDma2Data$ = this.zone50InsideDma2DataSubject.asObservable();
  public zone50InsideDma1Data$ = this.zone50InsideDma1DataSubject.asObservable();
  

   constructor() {
    this.initializeDataFetching(); 
   }

   ngOnInit(): void {

   }

   public initializeDataFetching() {
    this.fetchAllObjects(); // Initial call
    setInterval(() => {
      
      this.fetchAllObjects();
    }, 60000); // Fetch every 40 seconds
  }
  
  async fetchAllObjects() {
    const s3 = new AWS.S3({
      accessKeyId: '',
      secretAccessKey: '',
    });
  
    const params = { Bucket: 'tiruppurdata' };
  
    try {
      // List all objects in the S3 bucket
      const response = await s3.listObjectsV2(params).promise();
      const objectKeys = response.Contents?.map(item => item.Key) || [];
  
      // Fetch and process all objects concurrently
      const fetchPromises = objectKeys.map(async key => {
        try {
          if (!key) return null; // Skip null or undefined keys
  
          const objectParams = { ...params, Key: key };
          const data = await s3.getObject(objectParams).promise();
          const jsonString = new TextDecoder().decode(data.Body as Uint8Array);
  
          // Handle specific keys separately
          switch (key) {
            case 'Z30_ELSR_RC10':
              this.updateZone30DataEsrRc10(jsonString);
              return null;
            case 'Z50_ELSR_RC10':
              this.updateZone50DataEsrRc10(jsonString);
              return null;
            case 'Z50_DMA1_RC10':
              this.updateZone50Rc10DataEntryPoint1(jsonString);
              return null;
            case 'Z50_DMA2_RC10':
              this.updateZone50Rc10DataEntryPoint2(jsonString);
              return null;
            case 'Z50_DMA3_RC10':
              this.updateZone50Rc10DataEntryPoint3(jsonString);
              return null;
              case 'Z30_DMA7_RC10':
                this.updateZone30Rc10DataEntryPoint7(jsonString);
                return null;
              case 'Z30_DMA6_RC10':
                this.updateZone30Rc10DataEntryPoint6(jsonString);
                return null;
              case 'Z30_DMA5_RC10':
                this.updateZone30Rc10DataEntryPoint5(jsonString);
                return null;
              case 'Z30_DMA4_RC10':
                this.updateZone30Rc10DataEntryPoint4(jsonString);
                return null;
                case 'Z30_DMA3_RC10':
                  this.updateZone30Rc10DataEntryPoint3(jsonString);
                  return null;
                case 'Z30_DMA2_RC10':
                  this.updateZone30Rc10DataEntryPoint2(jsonString);
                  return null;
                case 'Z30_DMA1_RC10':
                  this.updateZone30Rc10DataEntryPoint1(jsonString);
                  return null;
            default:
              // Return parsed data for other keys
              return { key, data: JSON.parse(jsonString) };
          }
        } catch (error) {

          return null; // Return null on error to avoid breaking the promise chain
        }
      });
  
      const allData = await Promise.all(fetchPromises);
  
      // Process the data for other files
      allData.forEach(item => {
        if (!item) return; // Skip null items (errors or special keys)
  
        const { key, data } = item;
        switch (key) {

          case 'Z30_ELSR':
            this.updateZone30DataEsr(data);
            break;
          case 'Z50_ELSR':
            this.updateZone50DataEsr(data);
            break;
            case 'Z30_DMA7':
              this.updateZone30DataEntryPoint7(data);
              break;
            case 'Z30_DMA6':
              this.updateZone30DataEntryPoint6(data);
              break;
            case 'Z30_DMA5':
              this.updateZone30DataEntryPoint5(data);
              break;
            case 'Z30_DMA4':
              this.updateZone30DataEntryPoint4(data);
              break;
              case 'Z30_DMA3':
                this.updateZone30DataEntryPoint3(data);
                break;
              case 'Z30_DMA2':
                this.updateZone30DataEntryPoint2(data);
                break;
              case 'Z30_DMA1':
                this.updateZone30DataEntryPoint1(data);
                break;
          case 'Z50_DMA3':
            this.updateZone50DataEntryPoint3(data);
            break;
          case 'Z50_DMA2':
            this.updateZone50DataEntryPoint2(data);
            break;
          case 'Z50_DMA1':
            this.updateZone50DataEntryPoint1(data);
            break;
              case 'Z30_DL13':
                this.updateZone30DataLogger13(data);
                break;
                case 'Z30_DL12':
                  this.updateZone30DataLogger12(data);
                  break;
                  case 'Z30_DL11':
                    this.updateZone30DataLogger11(data);
                    break;
                    case 'Z30_DL10':
                      this.updateZone30DataLogger10(data);
                      break;
                      case 'Z30_DL9':
                        this.updateZone30DataLogger9(data);
                        break;
                case 'Z30_DL8':
                  this.updateZone30DataLogger8(data);
                  break;
            case 'Z30_DL7':
              this.updateZone30DataLogger7(data);
              break;
              case 'Z30_DL14':
                this.updateZone30DataLogger6(data);
                break;
              case 'Z30_DL5':
                this.updateZone30DataLogger5(data);
                break;
                case 'Z30_DL4':
                  this.updateZone30DataLogger4(data);
                  break;
                  case 'Z30_DL3':
                    this.updateZone30DataLogger3(data);
                    break;
              case 'Z30_DL2':
                this.updateZone30DataLogger2(data);
                break;
                case 'Z30_DL1':
                  this.updateZone30DataLogger1(data);
                  break;
          case 'Z50_DL7':
            this.updateZone50DataLogger7(data);
            break;
          case 'Z50_DL6':
            this.updateZone50DataLogger6(data);
            break;
          case 'Z50_DL5':
            this.updateZone50DataLogger5(data);
            break;
          case 'Z50_DL4':
            this.updateZone50DataLogger4(data);
            break;
          case 'Z50_DL3':
            this.updateZone50DataLogger3(data);
            break;
          case 'Z50_DL2':
            this.updateZone50DataLogger2(data);
            break;
          case 'Z50_DL1':
            this.updateZone50DataLogger1(data);
            break;
            case 'Z30_INDMA13':
              this.updateZone30InsideDma13(data);
              break;
              case 'Z30_INDMA12':
                this.updateZone30InsideDma12(data);
                break;
              case 'Z30_INDMA11':
                this.updateZone30InsideDma11(data);
                break;
              case 'Z30_INDMA10':
                this.updateZone30InsideDma10(data);
                break;
              case 'Z30_INDMA9':
                this.updateZone30InsideDma9(data);
                break;
            case 'Z30_INDMA8':
              this.updateZone30InsideDma8(data);
              break;
            case 'Z30_INDMA7':
              this.updateZone30InsideDma7(data);
              break;
              case 'Z30_INDMA6':
                this.updateZone30InsideDma6(data);
                break;
              case 'Z30_INDMA5':
                this.updateZone30InsideDma5(data);
                break;
              case 'Z30_INDMA4':
                this.updateZone30InsideDma4(data);
                break;
              case 'Z30_INDMA3':
                this.updateZone30InsideDma3(data);
                break;
              case 'Z30_INDMA2':
                this.updateZone30InsideDma2(data);
                break;
                case 'Z30_INDMA1':
                  this.updateZone30InsideDma1(data);
                  break;
          case 'Z50_INDMA6':
            this.updateZone50InsideDma6(data);
            break;
          case 'Z50_INDMA5':
            this.updateZone50InsideDma5(data);
            break;
          case 'Z50_INDMA4':
            this.updateZone50InsideDma4(data);
            break;
          case 'Z50_INDMA3':
            this.updateZone50InsideDma3(data);
            break;
          case 'Z50_INDMA2':
            this.updateZone50InsideDma2(data);
            break;
          case 'Z50_INDMA1':
            this.updateZone50InsideDma1(data);
            break;
          default:
  
            break;
        }
      });
    } catch (err) {

    }
  }
  
  
  
  public updateZone30DataEsrRc10(rawText: string) {
    try {
      const lines = rawText.split('\n'); // Split the string into lines
  
      const processedData = lines
        .filter((line: string) => line.trim() !== '') // Remove empty lines
        .map((line: string) => {
          const jsonObject = JSON.parse(line); // Parse each JSON line
          const testValue = jsonObject.Z30_ELSR; // Access the Z50_ELSR field
  
          const parts = testValue.split(','); // Split the string into parts
  
          return {
            date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
            pressure: parseFloat(parts[1]).toFixed(2),
            ph: parseFloat(parts[2]).toFixed(2),
            conductivity: parseFloat(parts[3]).toFixed(2),
            chlorine: parseFloat(parts[4]).toFixed(2),
            turbidity: parseFloat(parts[5]).toFixed(2),
            flow: parseFloat(parts[6]).toFixed(2),
            cumulative: parseFloat(parts[7]).toFixed(2),
            perDay: parseFloat(parts[8]).toFixed(2),
          };
        });

      this.zone30EsrRc10DataSubject.next(processedData); // Emit the processed data
    } catch (error) {
   
    }
  }
  public updateZone50DataEsrRc10(rawText: string) {
    try {
      const lines = rawText.split('\n'); // Split the string into lines
  
      const processedData = lines
        .filter((line: string) => line.trim() !== '') // Remove empty lines
        .map((line: string) => {
          const jsonObject = JSON.parse(line); // Parse each JSON line
          const testValue = jsonObject.Z50_ELSR; // Access the Z50_ELSR field
  
          const parts = testValue.split(','); // Split the string into parts
  
          return {
            date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
            pressure: parseFloat(parts[1]).toFixed(2),
            ph: parseFloat(parts[2]).toFixed(2),
            conductivity: parseFloat(parts[3]).toFixed(2),
            chlorine: parseFloat(parts[4]).toFixed(2),
            turbidity: parseFloat(parts[5]).toFixed(2),
            flow: parseFloat(parts[6]).toFixed(2),
            cumulative: parseFloat(parts[7]).toFixed(2),
            perDay: parseFloat(parts[8]).toFixed(2),
          };
        });
  
    

      this.zone50EsrRc10DataSubject.next(processedData); // Emit the processed data
    } catch (error) {
   
    }
  }
  public updateZone50Rc10DataEntryPoint1(rawText: string) {
    try {
      const lines = rawText.split('\n'); // Split the string into lines
  
      const processedData = lines
        .filter((line: string) => line.trim() !== '') // Remove empty lines
        .map((line: string) => {
          const jsonObject = JSON.parse(line); // Parse each JSON line
          const testValue = jsonObject.Z50_DMA1; // Access the Z50_ELSR field
          const parts = testValue.split(','); // Split the string into parts
  
          return {
            date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
            pressure: parseFloat(parts[1]).toFixed(2),
            ph: parseFloat(parts[2]).toFixed(2),
            conductivity: parseFloat(parts[3]).toFixed(2),
            chlorine: parseFloat(parts[4]).toFixed(2),
            turbidity: parseFloat(parts[5]).toFixed(2),
            flow: parseFloat(parts[6]).toFixed(2),
            cumulative: parseFloat(parts[7]).toFixed(2),
            perDay: parseFloat(parts[8]).toFixed(2),
          };
        });
  
      this.zone50DmaEntryPoint1Rc10DataSubject.next(processedData); // Emit the processed data
    } catch (error) {
   
    }
  }
  public updateZone50Rc10DataEntryPoint2(rawText: string) {
    try {
      const lines = rawText.split('\n'); // Split the string into lines
  
      const processedData = lines
        .filter((line: string) => line.trim() !== '') // Remove empty lines
        .map((line: string) => {
          const jsonObject = JSON.parse(line); // Parse each JSON line
          const testValue = jsonObject.Z50_DMA2; // Access the Z50_ELSR field
          const parts = testValue.split(','); // Split the string into parts
  
          return {
            date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
            pressure: parseFloat(parts[1]).toFixed(2),
            ph: parseFloat(parts[2]).toFixed(2),
            conductivity: parseFloat(parts[3]).toFixed(2),
            chlorine: parseFloat(parts[4]).toFixed(2),
            turbidity: parseFloat(parts[5]).toFixed(2),
            flow: parseFloat(parts[6]).toFixed(2),
            cumulative: parseFloat(parts[7]).toFixed(2),
            perDay: parseFloat(parts[8]).toFixed(2),
          };
        });
  
      this.zone50DmaEntryPoint2Rc10DataSubject.next(processedData); // Emit the processed data
    } catch (error) {
   
    }
  }
  public updateZone50Rc10DataEntryPoint3(rawText: string) {
    try {
      const lines = rawText.split('\n'); // Split the string into lines
  
      const processedData = lines
        .filter((line: string) => line.trim() !== '') // Remove empty lines
        .map((line: string) => {
          const jsonObject = JSON.parse(line); // Parse each JSON line
          const testValue = jsonObject.Z50_DMA3; // Access the Z50_ELSR field
          const parts = testValue.split(','); // Split the string into parts
  
          return {
            date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
            pressure: parseFloat(parts[1]).toFixed(2),
            ph: parseFloat(parts[2]).toFixed(2),
            conductivity: parseFloat(parts[3]).toFixed(2),
            chlorine: parseFloat(parts[4]).toFixed(2),
            turbidity: parseFloat(parts[5]).toFixed(2),
            flow: parseFloat(parts[6]).toFixed(2),
            cumulative: parseFloat(parts[7]).toFixed(2),
            perDay: parseFloat(parts[8]).toFixed(2),
          };
        });
  
      this.zone50DmaEntryPoint3Rc10DataSubject.next(processedData); // Emit the processed data
    } catch (error) {
   
    }
  }
  public updateZone30Rc10DataEntryPoint1(rawText: string) {
    try {
      const lines = rawText.split('\n'); // Split the string into lines
  
      const processedData = lines
        .filter((line: string) => line.trim() !== '') // Remove empty lines
        .map((line: string) => {
          const jsonObject = JSON.parse(line); // Parse each JSON line
          const testValue = jsonObject.Z30_DMA1; // Access the Z50_ELSR field
          const parts = testValue.split(','); // Split the string into parts
  
          return {
            date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
            pressure: parseFloat(parts[1]).toFixed(2),
            ph: parseFloat(parts[2]).toFixed(2),
            conductivity: parseFloat(parts[3]).toFixed(2),
            chlorine: parseFloat(parts[4]).toFixed(2),
            turbidity: parseFloat(parts[5]).toFixed(2),
            flow: parseFloat(parts[6]).toFixed(2),
            cumulative: parseFloat(parts[7]).toFixed(2),
            perDay: parseFloat(parts[8]).toFixed(2),
          };
        });
  
      this.zone30DmaEntryPoint1Rc10DataSubject.next(processedData); // Emit the processed data
    } catch (error) {
   
    }
  }
  public updateZone30Rc10DataEntryPoint2(rawText: string) {
    try {
      const lines = rawText.split('\n'); // Split the string into lines
  
      const processedData = lines
        .filter((line: string) => line.trim() !== '') // Remove empty lines
        .map((line: string) => {
          const jsonObject = JSON.parse(line); // Parse each JSON line
          const testValue = jsonObject.Z30_DMA2; // Access the Z50_ELSR field
          const parts = testValue.split(','); // Split the string into parts
  
          return {
            date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
            pressure: parseFloat(parts[1]).toFixed(2),
            ph: parseFloat(parts[2]).toFixed(2),
            conductivity: parseFloat(parts[3]).toFixed(2),
            chlorine: parseFloat(parts[4]).toFixed(2),
            turbidity: parseFloat(parts[5]).toFixed(2),
            flow: parseFloat(parts[6]).toFixed(2),
            cumulative: parseFloat(parts[7]).toFixed(2),
            perDay: parseFloat(parts[8]).toFixed(2),
          };
        });
  
      this.zone30DmaEntryPoint2Rc10DataSubject.next(processedData); // Emit the processed data
    } catch (error) {
   
    }
  }
  public updateZone30Rc10DataEntryPoint3(rawText: string) {
    try {
      const lines = rawText.split('\n'); // Split the string into lines
  
      const processedData = lines
        .filter((line: string) => line.trim() !== '') // Remove empty lines
        .map((line: string) => {
          const jsonObject = JSON.parse(line); // Parse each JSON line
          const testValue = jsonObject.Z30_DMA3; // Access the Z50_ELSR field
          const parts = testValue.split(','); // Split the string into parts
  
          return {
            date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
            pressure: parseFloat(parts[1]).toFixed(2),
            ph: parseFloat(parts[2]).toFixed(2),
            conductivity: parseFloat(parts[3]).toFixed(2),
            chlorine: parseFloat(parts[4]).toFixed(2),
            turbidity: parseFloat(parts[5]).toFixed(2),
            flow: parseFloat(parts[6]).toFixed(2),
            cumulative: parseFloat(parts[7]).toFixed(2),
            perDay: parseFloat(parts[8]).toFixed(2),
          };
        });
  
      this.zone30DmaEntryPoint3Rc10DataSubject.next(processedData); // Emit the processed data
    } catch (error) {
   
    }
  }
  public updateZone30Rc10DataEntryPoint4(rawText: string) {
    try {
      const lines = rawText.split('\n'); // Split the string into lines
  
      const processedData = lines
        .filter((line: string) => line.trim() !== '') // Remove empty lines
        .map((line: string) => {
          const jsonObject = JSON.parse(line); // Parse each JSON line
          const testValue = jsonObject.Z30_DMA4; // Access the Z50_ELSR field
          const parts = testValue.split(','); // Split the string into parts
  
          return {
            date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
            pressure: parseFloat(parts[1]).toFixed(2),
            ph: parseFloat(parts[2]).toFixed(2),
            conductivity: parseFloat(parts[3]).toFixed(2),
            chlorine: parseFloat(parts[4]).toFixed(2),
            turbidity: parseFloat(parts[5]).toFixed(2),
            flow: parseFloat(parts[6]).toFixed(2),
            cumulative: parseFloat(parts[7]).toFixed(2),
            perDay: parseFloat(parts[8]).toFixed(2),
          };
        });

      this.zone30DmaEntryPoint4Rc10DataSubject.next(processedData); // Emit the processed data
    } catch (error) {
   
    }
  }
  public updateZone30Rc10DataEntryPoint5(rawText: string) {
    try {
      const lines = rawText.split('\n'); // Split the string into lines
  
      const processedData = lines
        .filter((line: string) => line.trim() !== '') // Remove empty lines
        .map((line: string) => {
          const jsonObject = JSON.parse(line); // Parse each JSON line
          const testValue = jsonObject.Z30_DMA5; // Access the Z50_ELSR field
          const parts = testValue.split(','); // Split the string into parts
  
          return {
            date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
            pressure: parseFloat(parts[1]).toFixed(2),
            ph: parseFloat(parts[2]).toFixed(2),
            conductivity: parseFloat(parts[3]).toFixed(2),
            chlorine: parseFloat(parts[4]).toFixed(2),
            turbidity: parseFloat(parts[5]).toFixed(2),
            flow: parseFloat(parts[6]).toFixed(2),
            cumulative: parseFloat(parts[7]).toFixed(2),
            perDay: parseFloat(parts[8]).toFixed(2),
          };
        });
  
      this.zone30DmaEntryPoint5Rc10DataSubject.next(processedData); // Emit the processed data
    } catch (error) {
   
    }
  }
  public updateZone30Rc10DataEntryPoint6(rawText: string) {
    try {
      const lines = rawText.split('\n'); // Split the string into lines
  
      const processedData = lines
        .filter((line: string) => line.trim() !== '') // Remove empty lines
        .map((line: string) => {
          const jsonObject = JSON.parse(line); // Parse each JSON line
          const testValue = jsonObject.Z30_DMA6; // Access the Z50_ELSR field
          const parts = testValue.split(','); // Split the string into parts
  
          return {
            date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
            pressure: parseFloat(parts[1]).toFixed(2),
            ph: parseFloat(parts[2]).toFixed(2),
            conductivity: parseFloat(parts[3]).toFixed(2),
            chlorine: parseFloat(parts[4]).toFixed(2),
            turbidity: parseFloat(parts[5]).toFixed(2),
            flow: parseFloat(parts[6]).toFixed(2),
            cumulative: parseFloat(parts[7]).toFixed(2),
            perDay: parseFloat(parts[8]).toFixed(2),
          };
        });
  
      this.zone30DmaEntryPoint6Rc10DataSubject.next(processedData); // Emit the processed data
    } catch (error) {
   
    }
  }
  public updateZone30Rc10DataEntryPoint7(rawText: string) {
    try {
      const lines = rawText.split('\n'); // Split the string into lines
  
      const processedData = lines
        .filter((line: string) => line.trim() !== '') // Remove empty lines
        .map((line: string) => {
          const jsonObject = JSON.parse(line); // Parse each JSON line
          const testValue = jsonObject.Z30_DMA7; // Access the Z50_ELSR field
          const parts = testValue.split(','); // Split the string into parts
  
          return {
            date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
            pressure: parseFloat(parts[1]).toFixed(2),
            ph: parseFloat(parts[2]).toFixed(2),
            conductivity: parseFloat(parts[3]).toFixed(2),
            chlorine: parseFloat(parts[4]).toFixed(2),
            turbidity: parseFloat(parts[5]).toFixed(2),
            flow: parseFloat(parts[6]).toFixed(2),
            cumulative: parseFloat(parts[7]).toFixed(2),
            perDay: parseFloat(parts[8]).toFixed(2),
          };
        });
  
      this.zone30DmaEntryPoint7Rc10DataSubject.next(processedData); // Emit the processed data
    } catch (error) {
   
    }
  }
  public updateZone30DataEsr(data: any) {
    const testValue = data.Z30_ELSR;
   
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
      turbidity: parseFloat(parts[5]).toFixed(2),
      flow: parseFloat(parts[6]).toFixed(2),
      cumulative: parseFloat(parts[7]).toFixed(2),
      perDay: parseFloat(parts[8]).toFixed(2),
    };
  

    this.zone30EsrDataSubject.next(processedData); // Emit updated data
   }
   public updateZone50DataEsr(data: any) {
    const testValue = data.Z50_ELSR;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
      turbidity: parseFloat(parts[5]).toFixed(2),
      flow: parseFloat(parts[6]).toFixed(2),
      cumulative: parseFloat(parts[7]).toFixed(2),
      perDay: parseFloat(parts[8]).toFixed(2),
    };

    this.zone50EsrDataSubject.next(processedData); // Emit updated data
   }
   public updateZone30DataEntryPoint7(data: any) {
    const testValue = data.Z30_DMA7;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
      flow: parseFloat(parts[6]).toFixed(2),
      cumulative: parseFloat(parts[7]).toFixed(2),
      perDay: parseFloat(parts[8]).toFixed(2),
    };

    this.zone30DmaEntryPoint7DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataEntryPoint6(data: any) {
    const testValue = data.Z30_DMA6;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
      flow: parseFloat(parts[6]).toFixed(2),
      cumulative: parseFloat(parts[7]).toFixed(2),
      perDay: parseFloat(parts[8]).toFixed(2),
    };

    this.zone30DmaEntryPoint6DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataEntryPoint5(data: any) {
    const testValue = data.Z30_DMA5;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
      flow: parseFloat(parts[6]).toFixed(2),
      cumulative: parseFloat(parts[7]).toFixed(2),
      perDay: parseFloat(parts[8]).toFixed(2),
    };

    this.zone30DmaEntryPoint5DataSubject.next(processedData); // Emit updated data
  }
   public updateZone30DataEntryPoint4(data: any) {
    const testValue = data.Z30_DMA4;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
      flow: parseFloat(parts[6]).toFixed(2),
      cumulative: parseFloat(parts[7]).toFixed(2),
      perDay: parseFloat(parts[8]).toFixed(2),
    };

    this.zone30DmaEntryPoint4DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataEntryPoint3(data: any) {
    const testValue = data.Z30_DMA3;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
      flow: parseFloat(parts[6]).toFixed(2),
      cumulative: parseFloat(parts[7]).toFixed(2),
      perDay: parseFloat(parts[8]).toFixed(2),
    };

    this.zone30DmaEntryPoint3DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataEntryPoint2(data: any) {
    const testValue = data.Z30_DMA2;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
      flow: parseFloat(parts[6]).toFixed(2),
      cumulative: parseFloat(parts[7]).toFixed(2),
      perDay: parseFloat(parts[8]).toFixed(2),
    };

    this.zone30DmaEntryPoint2DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataEntryPoint1(data: any) {
    const testValue = data.Z30_DMA1;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
      flow: parseFloat(parts[6]).toFixed(2),
      cumulative: parseFloat(parts[7]).toFixed(2),
      perDay: parseFloat(parts[8]).toFixed(2),
    };

    this.zone30DmaEntryPoint1DataSubject.next(processedData); // Emit updated data
  }
   public updateZone50DataEntryPoint3(data: any) {
     const testValue = data.Z50_DMA3;

     const parts = testValue.split(',');
     const processedData = {
       date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
       pressure: parseFloat(parts[1]).toFixed(2),
       ph: parseFloat(parts[2]).toFixed(2),
       conductivity: parseFloat(parts[3]).toFixed(2),
       chlorine: parseFloat(parts[4]).toFixed(2),
       flow: parseFloat(parts[6]).toFixed(2),
       cumulative: parseFloat(parts[7]).toFixed(2),
       perDay: parseFloat(parts[8]).toFixed(2),
     };
 
     this.zone50DmaEntryPoint3DataSubject.next(processedData); // Emit updated data
   }
   public updateZone50DataEntryPoint2(data: any) {
    const testValue = data.Z50_DMA2;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
      flow: parseFloat(parts[6]).toFixed(2),
      cumulative: parseFloat(parts[7]).toFixed(2),
      perDay: parseFloat(parts[8]).toFixed(2),
    };

    this.zone50DmaEntryPoint2DataSubject.next(processedData); // Emit updated data
  }
  public updateZone50DataEntryPoint1(data: any) {
    const testValue = data.Z50_DMA1;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
      flow: parseFloat(parts[6]).toFixed(2),
      cumulative: parseFloat(parts[7]).toFixed(2),
      perDay: parseFloat(parts[8]).toFixed(2),
    };

    this.zone50DmaEntryPoint1DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataLogger13(data: any) {
    const testValue = data.Z30_DL13;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone30DataLogger13DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataLogger12(data: any) {
    const testValue = data.Z30_DL12;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone30DataLogger12DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataLogger11(data: any) {
    const testValue = data.Z30_DL11;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone30DataLogger11DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataLogger10(data: any) {
    const testValue = data.Z30_DL10;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone30DataLogger10DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataLogger9(data: any) {
    const testValue = data.Z30_DL9;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone30DataLogger9DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataLogger8(data: any) {
    const testValue = data.Z30_DL8;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone30DataLogger8DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataLogger7(data: any) {
    const testValue = data.Z30_DL7;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone30DataLogger7DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataLogger6(data: any) {
    const testValue = data.Z30_DL14;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone30DataLogger6DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataLogger5(data: any) {
    const testValue = data.Z30_DL5;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone30DataLogger5DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataLogger4(data: any) {
    const testValue = data.Z30_DL4;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone30DataLogger4DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataLogger3(data: any) {
    const testValue = data.Z30_DL3;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone30DataLogger3DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataLogger2(data: any) {
    const testValue = data.Z30_DL2;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone30DataLogger2DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30DataLogger1(data: any) {
    const testValue = data.Z30_DL1;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone30DataLogger1DataSubject.next(processedData); // Emit updated data
  }
  public updateZone50DataLogger7(data: any) {
    const testValue = data.Z50_DL7;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone50DataLogger7DataSubject.next(processedData); // Emit updated data
  }
   public updateZone50DataLogger6(data: any) {
     const testValue = data.Z50_DL6;
 
     const parts = testValue.split(',');
     const processedData = {
       date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
       pressure: parseFloat(parts[1]).toFixed(2),
     };
 
     this.zone50DataLogger6DataSubject.next(processedData); // Emit updated data
   }
   public updateZone50DataLogger5(data: any) {
    const testValue = data.Z50_DL5;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone50DataLogger5DataSubject.next(processedData); // Emit updated data
  }
  public updateZone50DataLogger4(data: any) {
    const testValue = data.Z50_DL4;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone50DataLogger4DataSubject.next(processedData); // Emit updated data
  }
   public updateZone50DataLogger3(data: any) {
    const testValue = data.Z50_DL3;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone50DataLogger3DataSubject.next(processedData); // Emit updated data
  }
  public updateZone50DataLogger2(data: any) {
    const testValue = data.Z50_DL2;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone50DataLogger2DataSubject.next(processedData); // Emit updated data
  }
  public updateZone50DataLogger1(data: any) {
    const testValue = data.Z50_DL1;

    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
    };

    this.zone50DataLogger1DataSubject.next(processedData); // Emit updated data
  }


  public updateZone30InsideDma13(data: any) {
    const testValue = data.Z30_INDMA13;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone30InsideDma13DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30InsideDma12(data: any) {
    const testValue = data.Z30_INDMA12;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone30InsideDma12DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30InsideDma11(data: any) {
    const testValue = data.Z30_INDMA11;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone30InsideDma11DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30InsideDma10(data: any) {
    const testValue = data.Z30_INDMA10;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone30InsideDma10DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30InsideDma9(data: any) {
    const testValue = data.Z30_INDMA9;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone30InsideDma9DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30InsideDma8(data: any) {
    const testValue = data.Z30_INDMA8;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone30InsideDma8DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30InsideDma7(data: any) {
    const testValue = data.Z30_INDMA7;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone30InsideDma7DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30InsideDma6(data: any) {
    const testValue = data.Z30_INDMA6;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone30InsideDma6DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30InsideDma5(data: any) {
    const testValue = data.Z30_INDMA5;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone30InsideDma5DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30InsideDma4(data: any) {
    const testValue = data.Z30_INDMA4;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone30InsideDma4DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30InsideDma3(data: any) {
    const testValue = data.Z30_INDMA3;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone30InsideDma3DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30InsideDma2(data: any) {
    const testValue = data.Z30_INDMA2;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone30InsideDma2DataSubject.next(processedData); // Emit updated data
  }
  public updateZone30InsideDma1(data: any) {
    const testValue = data.Z30_INDMA1;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone30InsideDma1DataSubject.next(processedData); // Emit updated data
  }
   public updateZone50InsideDma6(data: any) {
     const testValue = data.Z50_INDMA6;
     const parts = testValue.split(',');
     const processedData = {
       date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
       pressure: parseFloat(parts[1]).toFixed(2),
       ph: parseFloat(parts[2]).toFixed(2),
       conductivity: parseFloat(parts[3]).toFixed(2),
       chlorine: parseFloat(parts[4]).toFixed(2),
     };
 
     this.zone50InsideDma6DataSubject.next(processedData); // Emit updated data
   }
   public updateZone50InsideDma5(data: any) {
    const testValue = data.Z50_INDMA5;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone50InsideDma5DataSubject.next(processedData); // Emit updated data
  }
  public updateZone50InsideDma4(data: any) {
    const testValue = data.Z50_INDMA4;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone50InsideDma4DataSubject.next(processedData); // Emit updated data
    
  }
   public updateZone50InsideDma3(data: any) {
    const testValue = data.Z50_INDMA3;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone50InsideDma3DataSubject.next(processedData); // Emit updated data
  }
  public updateZone50InsideDma2(data: any) {
    const testValue = data.Z50_INDMA2;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone50InsideDma2DataSubject.next(processedData); // Emit updated data
  }
  public updateZone50InsideDma1(data: any) {
    const testValue = data.Z50_INDMA1;
    const parts = testValue.split(',');
    const processedData = {
      date: new Date(parseFloat(parts[0]) * 1000).toLocaleString(),
      pressure: parseFloat(parts[1]).toFixed(2),
      ph: parseFloat(parts[2]).toFixed(2),
      conductivity: parseFloat(parts[3]).toFixed(2),
      chlorine: parseFloat(parts[4]).toFixed(2),
    };

    this.zone50InsideDma1DataSubject.next(processedData); // Emit updated data
  }

  
  
}
