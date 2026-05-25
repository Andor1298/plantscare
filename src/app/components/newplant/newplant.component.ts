import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { Plant } from '../../interfaces/plant';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-newplant',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './newplant.component.html',
  styleUrl: './newplant.component.css'
})
export class NewplantComponent {
  plant: Plant = {
    name: '',
    species: '',
    water_interval_days: 0
  }


  constructor(private apiService: ApiService) {}

  savePlant() {
    if (this.plant.name =='' || this.plant.species == '' || this.plant.water_interval_days == 0) {
      return;
    }
    this.apiService.postPlant(this.plant).subscribe({
      next: (data) => {
        alert('Sikeres növény felvétel')
      },
      error: (err) => {
        alert(err)
      }
    })
  }
}
