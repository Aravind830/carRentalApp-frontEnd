import { Routes } from '@angular/router';
import { CarListComponent } from './components/car-list/car-list.component';
import { RentCarComponent } from './components/rent-car/rent-car.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LoginComponent } from './components/login/login.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'cars', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'cars', component: CarListComponent, canActivate: [authGuard] },
  { path: 'rent/:carId', component: RentCarComponent, canActivate: [authGuard] },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] }
];
