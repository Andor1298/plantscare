import { Component, OnInit } from '@angular/core';
import { NgForOf } from "@angular/common";
import { ApiService } from '../../services/api.service';
import { Statistic } from '../../interfaces/statistic';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NgForOf],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  constructor(private apiService: ApiService) {}

  statisticsData: Statistic[] = [];

  ngOnInit(): void {
    this.getData();
  }

  getData() {
    this.apiService.getStatistics().subscribe({
      next: (data) => {
        this.statisticsData = data as Statistic[];
      },
      error: (err) => {
        console.log(err);
      }
    });
  }
}
