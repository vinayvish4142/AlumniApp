import { Component } from '@angular/core';
import { MaterialModule } from '../../material/material.module';
@Component({
  selector: 'alumni-admin-dashboard',
  imports: [MaterialModule],
  templateUrl: './alumni-admin-dashboard.component.html',
  styleUrl: './alumni-admin-dashboard.component.css'
})
export class AlumniAdminDashboardComponent {

  scaleValue: number = 50; // Default scale value
  statusText: string = this.getStatusText(this.scaleValue);
  public studentStrengthData = [50, 80, 120, 90, 70];
  public studentStrengthLabels = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'];

  public chartOptions = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Number of Students'
        }
      }
    }
  };

  public chartType = 'bar';
  // Function to update status text based on scale value
  updateStatus() {
    this.statusText = this.getStatusText(this.scaleValue);
  }

  // Function to return status text based on scale value
  getStatusText(value: number): string {
    if (value < 25) {
      return `${value}% - Inactive`;
    } else if (value < 50) {
      return `${value}% - Recently Active`;
    } else if (value < 75) {
      return `${value}% - Active`;
    } else {
      return `${value}% - Highly Active`;
    }
  }

  
  
}
