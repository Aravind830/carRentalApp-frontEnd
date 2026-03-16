import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Car {
  id?: number;
  make: string;
  model: string;
  year: number;
  available: boolean;
  pricePerDay: number;
}

export interface User {
  id?: number;
  name: string;
  email: string;
}

export interface Rental {
  id?: number;
  car?: Car;
  user?: User;
  startDate: string;
  endDate: string;
  totalCost?: number;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // private baseUrl = 'https://carrentalapp-584v.onrender.com/api';
  private baseUrl = 'http://localhost:8081/api';

  constructor(private http: HttpClient) { }

  getCars(): Observable<Car[]> {
    return this.http.get<Car[]>(`${this.baseUrl}/cars`);
  }

  rentCar(carId: number, userId: number, rental: Rental): Observable<Rental> {
    return this.http.post<Rental>(`${this.baseUrl}/rentals/rent?carId=${carId}&userId=${userId}`, rental);
  }

  getUserRentals(userId: number): Observable<Rental[]> {
    return this.http.get<Rental[]>(`${this.baseUrl}/rentals/user/${userId}`);
  }
}
