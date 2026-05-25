import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { PlantsComponent } from './components/plants/plants.component';
import { WateringsComponent } from './components/waterings/waterings.component';
import { NewplantComponent } from './components/newplant/newplant.component';

export const routes: Routes = [
    { path: 'dashboard', component: DashboardComponent},
    { path: 'plants', component: PlantsComponent},
    { path: 'newplant', component: NewplantComponent},

    { path: 'waterings', component: WateringsComponent},

    { path: '', component: DashboardComponent},

];
