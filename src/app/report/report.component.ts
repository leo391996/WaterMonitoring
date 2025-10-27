import { isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { TimestreamQueryClient, QueryCommand } from '@aws-sdk/client-timestream-query';
@Component({
  selector: 'app-report',
  templateUrl: './report.component.html',
  styleUrls: ['./report.component.css']
})
export class ReportComponent {
  data: any[] = [];
  thirdArray: string[] = [];
  arrays: (number | null)[][] = [];
  phaseVoltageRYData: { time: string, phaseVoltageRY: number }[] = [];
  displayedColumns: number[] = [1, 2, 3, 11, 12, 13, 28, 29, 30, 31, 40, 41, 42, 43, 56];
  columnLabels: string[] = ['Time', ...Array.from({ length: 60 }, (_, i) => (i + 1).toString())];
  fullColumnLabels: string[] = [
    'TIME', 'CURRENT R', 'CURRENT Y', 'CURRENT B', 'PHASE VOLTAGE RY', 'PHASE VOLTAGE YB', 'PHASE VOLTAGE BR',
    'ACTIVE POWER R', 'ACTIVE POWER Y', 'ACTIVE POWER B', 'ACTIVE POWER TOTAL', 'POWER FACTOR R', 'POWER FACTOR Y',
    'POWER FACTOR B', 'POWER FACTOR TOTAL', 'FREQUENCY'
  ];
  filteredData: any[][] = [];
  filteredSpecificData: any[][] = [];

  private timestreamClient: TimestreamQueryClient;








 
  startDate!: string;
  startTime!: string;
  endDate!: string;
  endTime!: string;
  filteredData1: any;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
   
    this.timestreamClient = this.initializeTimestreamClient();
  }

  ngOnInit(): void {
    // const query = 'SELECT * FROM "KaliDB"."PowerMonitoring" ORDER BY time DESC LIMIT 10';
    // this.fetchData(query);
    this.timestreamClient = this.initializeTimestreamClient();
  }

  initializeTimestreamClient(): TimestreamQueryClient {
    return new TimestreamQueryClient({
      region: 'us-east-1',
      credentials: {
        accessKeyId: '',
        secretAccessKey: '',
      }
    });
  }

  async fetchData1(): Promise<void> {
    if (!this.startDate || !this.startTime || !this.endDate || !this.endTime) {
      console.error('Please provide all date and time inputs.');
      return;
    }

    const startDateTime = `${this.startDate} ${this.startTime}:00`;
    const endDateTime = `${this.endDate} ${this.endTime}:00`;
    const query = `
      SELECT * 
      FROM "KaliDB"."PowerMonitoring" 
      WHERE time BETWEEN '${startDateTime}' AND '${endDateTime}' 
      ORDER BY time DESC 
      LIMIT 10
    `;

    const command = new QueryCommand({ QueryString: query });

    try {
      const response = await this.timestreamClient.send(command);
      if (response.Rows && response.Rows.length > 0) {
        this.filteredData1 = this.processFetchedData(response.Rows);
      } else {
        console.error('No data found for the specified range.');
      }
    } catch (error) {
      console.error('Error fetching data from Timestream:', error);
    }
  }

  processFetchedData1(rows: any[]): any[] {
    // Parse and map rows into a readable format
    return rows.map(row => ({
      time: row.Data[0]?.ScalarValue,
      value1: row.Data[1]?.ScalarValue,
      value2: row.Data[2]?.ScalarValue,
      // Map other fields as needed
    }));
  }
  initializeTimestreamClient1(): TimestreamQueryClient {
    return new TimestreamQueryClient({
      region: 'us-east-1',
      credentials: {
        accessKeyId: '',
        secretAccessKey: ''
      }
    });
  }

  async fetchData(query: string): Promise<void> {
    const command = new QueryCommand({ QueryString: query });
    try {
      const response = await this.timestreamClient.send(command);
      if (response.Rows && response.Rows.length > 0) {
        this.processFetchedData(response.Rows);
        this.filteredData = this.getFilteredTableData();
        this.filteredSpecificData = this.getSpecificColumnsData();
        this.preparePhaseVoltageRYData();
        
      } else {
        console.error('No data returned in response.');
      }
    } catch (error) {
      console.error('Error fetching data from Timestream:', error);
    }
  }

  processFetchedData(rows: any[]): void {
    this.data = rows.map((row: any) => row.Data.map((cell: any) => cell.ScalarValue));

    this.data.forEach(row => {
      if (row[4]) {
        const values = row[4].split(',').map((val: string) => val.trim());
        this.thirdArray.push(values[0]);
        values.slice().forEach((val: string, index: number) => {
          if (!this.arrays[index]) this.arrays[index] = [];
          const num = Number(val);
          this.arrays[index].push(isNaN(num) ? null : num);
        });
      }
    });
  }

  preparePhaseVoltageRYData(): void {
    this.phaseVoltageRYData = [];
    this.filteredData.forEach(row => {
      const time = row[0]; // Assuming time is in the first column
      const phaseVoltageRY = row[4]; // Assuming 'PHASE VOLTAGE RY' is in column 4
      if (phaseVoltageRY !== 'N/A') {
        this.phaseVoltageRYData.push({
          time: time,
          phaseVoltageRY: Number(phaseVoltageRY) || 0
        });
      }
    });
  }

  getFilteredTableData(): any[][] {
    return this.arrays[0].map((_, rowIndex) =>
      [this.thirdArray[rowIndex], ...this.displayedColumns.map(colIndex => this.arrays[colIndex][rowIndex] ?? 'N/A')]
    );
  }

  getSpecificColumnsData(): any[][] {
    const fullColumns = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
    return this.arrays[0].map((_, rowIndex) =>
      [this.thirdArray[rowIndex], ...fullColumns.map(colIndex => this.arrays[colIndex][rowIndex] ?? 'N/A')]
    );
  }

  exportToCSV(): void {
    if (isPlatformBrowser(this.platformId)) {
      const headers = ['Time', ...this.displayedColumns.map(index => this.columnLabels[index])];
      const rows = [
        headers,
        ...this.thirdArray.map((time, i) => [
          time,
          ...this.displayedColumns.map(index => this.arrays[index][i] ?? '')
        ])
      ];

      let csvContent = 'data:text/csv;charset=utf-8,' + rows.map(e => e.join(',')).join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', 'report.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }
}
