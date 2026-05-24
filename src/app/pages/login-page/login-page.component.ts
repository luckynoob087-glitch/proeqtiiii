import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService, LoginRequest } from '../../services/auth.service';
import { HeaderComponent } from '../../shared/header/header.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HeaderComponent],
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css'],
})
export class LoginPageComponent {
  formData: LoginRequest = {
    phoneNumber: '',
    password: '',
  };

  isLoading = false;
  errorMessage = '';
  showPassword = false;

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  onSubmit(): void {
    this.errorMessage = '';

    if (!this.formData.phoneNumber || !this.formData.password) {
      this.errorMessage = 'Please fill in all fields.';
      return;
    }

    this.isLoading = true;

    this.authService.login(this.formData).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.isLoading = false;
        if (err.status === 0) {
          this.errorMessage = 'Cannot connect to server. Check your internet connection.';
          return;
        }

        if (err.status === 401) {
          this.errorMessage = 'Invalid phone number or password.';
          return;
        }

        const body = err.error;

        if (typeof body === 'string' && body.length > 0) {
          this.errorMessage = body;
          return;
        }

        if (body?.message) {
          this.errorMessage = body.message;
          return;
        }

        this.errorMessage = `Error ${err.status}: Login failed. Please try again.`;
      },
    });
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }
}
