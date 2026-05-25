import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Watering } from '../../interfaces/watering';
import { CommonModule, NgForOf } from "@angular/common";
import { Plant } from '../../interfaces/plant';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-waterings',
  standalone: true,
  imports: [NgForOf, FormsModule, CommonModule],
  templateUrl: './waterings.component.html',
  styleUrl: './waterings.component.css'
})
export class WateringsComponent implements OnInit {

  constructor(private apiService: ApiService) { }

  plants: Plant[] = [];
  waterings: Watering[] = [];

  selectedPlant: Plant = {
    name: '',
    species: '',
    water_interval_days: 0
  };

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

  loadWateringData() {
    console.log(this.selectedPlant)
  }
}
