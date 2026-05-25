import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Plant } from '../../interfaces/plant';
import { NgForOf } from "@angular/common";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-plants',
  standalone: true,
  imports: [NgForOf, RouterLink],
  templateUrl: './plants.component.html',
  styleUrl: './plants.component.css'
})
export class PlantsComponent implements OnInit {

  constructor(private apiService: ApiService) { }

  plants: Plant[] = [];

  ngOnInit(): void {
    this.getData();
  }

  getData() {
    this.apiService.getAllPlants().subscribe({
      next: (data) => {
        this.plants = data as Plant[];
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  deletePlant(id: number) {
    if (confirm("Biztosan törölni szeretnéd?")) {
      this.apiService.deletePlant(id).subscribe({
        next: (data) => {
          this.getData();
        },
        error: (error) => {
          alert(error);
        }
      })
    }
  }
}
