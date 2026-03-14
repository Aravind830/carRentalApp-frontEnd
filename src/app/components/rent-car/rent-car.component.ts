import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService, Car, Rental, User } from '../../services/api.service';

@Component({
  selector: 'app-rent-car',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './rent-car.component.html',
  styleUrls: ['./rent-car.component.css']
})
export class RentCarComponent implements OnInit {
  carId: number | null = null;
  car: Car | null = null;
  
  user: User = { name: '', email: '' };
  rental: Rental = { startDate: '', endDate: '' };
  
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.carId = Number(params.get('carId'));
      this.fetchCarDetails();
    });
  }

  fetchCarDetails() {
    this.apiService.getCars().subscribe(cars => {
      this.car = cars.find(c => c.id === this.carId) || null;
    });
  }

  onSubmit() {
    if (!this.carId || !this.user.name || !this.user.email || !this.rental.startDate || !this.rental.endDate) {
      this.error = "Please fill in all fields.";
      return;
    }
    this.loading = true;
    
    // Using userId 1 for demonstration logic
    this.apiService.rentCar(this.carId, 1, this.rental).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.error = err.message || "Failed to rent car.";
        this.loading = false;
        // Removed console.error
      }
    });
  }
}
