import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService, RegisterRequest } from '../../services/auth.service';
import { HeaderComponent } from '../../shared/header/header.component';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HeaderComponent],
  templateUrl: './register-page.component.html',
  styleUrls: ['./register-page.component.css'],
})
export class RegisterPageComponent {
  formData: RegisterRequest = {
    phoneNumber: '',
    email: '',
    firstName: '',
    lastName: '',
    password: '',
    confirmPassword: '',
    role: 'user',
  };

  isLoading = false;
  errorMessage = '';
  successMessage = '';
  showPassword = false;
  showConfirmPassword = false;

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  get passwordsMatch(): boolean {
    return (
      !this.formData.confirmPassword || this.formData.password === this.formData.confirmPassword
    );
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.formData.phoneNumber || !this.formData.password || !this.formData.confirmPassword) {
      this.errorMessage = 'Please fill in all fields.';
      return;
    }

    if (this.formData.password !== this.formData.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    this.isLoading = true;

    this.authService.register(this.formData).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.successMessage = 'Account created! Redirecting to login...';
        setTimeout(() => this.router.navigate(['/login']), 1800);
      },
      error: (err) => {
        this.isLoading = false;
        if (err.status === 0) {
          this.errorMessage = 'Cannot connect to server. Check your internet connection.';
          return;
        }

        // Try to extract a meaningful message from any response shape
        const body = err.error;

        if (typeof body === 'string' && body.length > 0) {
          this.errorMessage = body;
          return;
        }

        if (body?.errors) {
          // ASP.NET Identity validation errors: { errors: { Password: ['...'], Email: ['...'] } }
          const messages: string[] = [];
          for (const key of Object.keys(body.errors)) {
            const vals = body.errors[key];
            if (Array.isArray(vals)) messages.push(...vals);
          }
          this.errorMessage = messages.join(' ') || 'Validation failed.';
          return;
        }

        if (body?.message) {
          this.errorMessage = body.message;
          return;
        }

        if (body?.title) {
          this.errorMessage = body.title;
          return;
        }

        this.errorMessage = `Error ${err.status}: Registration failed. Please try again.`;
      },
    });
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }
  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }
}
