import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  username = '';
  password = '';
  email = '';
  fullName = '';
  error = '';
  success = '';

  constructor(private authService: AuthService, private router: Router) {}

  register() {
    this.authService.register({
      username: this.username,
      password: this.password,
      email: this.email,
      full_name: this.fullName
    }).subscribe({
      next: (res) => {
        if (res.success) {
          this.success = 'Registration successful! Please login.';
          setTimeout(() => this.router.navigate(['/login']), 1500);
        } else {
          this.error = res.message || 'Registration failed';
        }
      },
      error: (err) => {
        this.error = err.error?.message || 'Registration failed';
      }
    });
  }
}
