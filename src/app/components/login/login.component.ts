import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  isLoginView = true;
  loginData = { email: '', password: '' };
  registerData = { email: '', password: '' };
  errorMessage = '';
  successMessage = '';
  isLoading = false;

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    this.errorMessage = '';
    this.isLoading = true;
    this.authService.login(this.loginData).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/cars']);
      },
      error: () => {
        this.isLoading = false;
        this.errorMessage = 'Invalid credentials';
      }
    });
  }

  register() {
    this.errorMessage = '';
    this.successMessage = '';
    this.isLoading = true;
    this.authService.register(this.registerData).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.successMessage = 'Registered successfully! Please login.';
        this.isLoginView = true;
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error || 'Registration failed';
      }
    });
  }
}
