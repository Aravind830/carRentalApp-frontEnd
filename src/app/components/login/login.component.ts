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

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    this.errorMessage = '';
    this.authService.login(this.loginData).subscribe({
      next: () => {
        this.router.navigate(['/cars']);
      },
      error: () => {
        this.errorMessage = 'Invalid credentials';
      }
    });
  }

  register() {
    this.errorMessage = '';
    this.successMessage = '';
    this.authService.register(this.registerData).subscribe({
      next: (res) => {
        this.successMessage = 'Registered successfully! Please login.';
        this.isLoginView = true;
      },
      error: (err) => {
        this.errorMessage = err.error || 'Registration failed';
      }
    });
  }
}
