import { Component, OnInit } from '@angular/core';
import { Plant } from '../../interfaces/plant';
import { ApiService } from '../../services/api.service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-editplant',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './editplant.component.html',
  styleUrl: './editplant.component.css'
})
export class EditplantComponent implements OnInit {
  constructor(private apiService: ApiService) { }

  plant: Plant = {
    id: 0,
    name: '',
    species: '',
    water_interval_days: 0
  }

  modifiedPlant: Plant = {
    name: '',
    species: '',
    water_interval_days: 0
  }

  ngOnInit(): void {
    this.getPlantData();
  }

  getPlantData() {
  }



  savePlant() {
    if (this.plant.name == '' || this.plant.species == '' || this.plant.water_interval_days == 0) {
      return;
    }
    this.modifiedPlant = {
      name: this.plant.name,
      species: this.plant.species,
      water_interval_days: this.plant.water_interval_days
    }
    this.apiService.patchPlant(this.plant.id!, this.modifiedPlant).subscribe({
      next: (data) => {
        alert('Sikeres növény módosítás')
      },
      error: (err) => {
        alert(err)
      }
    })
  }
}
