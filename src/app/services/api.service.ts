import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Statistic } from '../interfaces/statistic';
import { Plant } from '../interfaces/plant';
import { Watering } from '../interfaces/watering';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http: HttpClient) {}

  urlPath = "http://localhost:3000/api"

  getStatistics() {
    return this.http.get(`${this.urlPath}/plants/stats`);
  }

  getAllPlants() {
    return this.http.get(`${this.urlPath}/plants`);
  }

  getPlantById(id: number) {
    return this.http.get(`${this.urlPath}/plants/${id}`)
  }

  postPlant(plant: Plant) {
    return this.http.post(`${this.urlPath}/plants`, plant)
  }

  patchPlant(id: number, plant: Plant) {
    return this.http.patch(`${this.urlPath}/plants/${id}`, plant)
  }

  deletePlant(id: number) {
    return this.http.delete(`${this.urlPath}/plants/${id}`);
  }

  getWateringsByPlantId(id: number) {
    return this.http.get(`${this.urlPath}/plants/${id}/waterings`)
  }

  postWatering(watering: Watering) {
    return this.http.get(`${this.urlPath}/waterings`);
  }

  deleteWatering(id: number) {
    return this.http.delete(`${this.urlPath}/waterings/${id}`);
  }

}
