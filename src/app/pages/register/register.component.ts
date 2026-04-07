import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  registerData = {
    fullName: '',
    email: '',
    phoneNumber: '',
    password: '',
    verifyPassword: '',
    role: 'ADMIN'
  };

  roles = ['ADMIN', 'ACCOUNTANT', 'EXTERNAL'];
  errorMessage = '';

  onSubmit() {
    if (this.registerData.password !== this.registerData.verifyPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    const { verifyPassword, ...dataToSend } = this.registerData;

    this.authService.register(dataToSend).subscribe({
      next: () => {
        this.router.navigate(['/customers']);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Registration failed. Please check your inputs.';
      }
    });
  }
}
