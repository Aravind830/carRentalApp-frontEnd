import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService, Rental } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  rentals: Rental[] = [];
  loading = true;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    // Assuming userId 1 for demonstration
    this.apiService.getUserRentals(1).subscribe({
      next: (data) => {
        this.rentals = data;
        this.loading = false;
      },
      error: (err) => {
        // Removed console.error
        this.loading = false;
      }
    });
  }
}
