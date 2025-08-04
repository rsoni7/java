import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';
import { Router } from '@angular/router';
import { TransactionService } from './services/transaction.service';
import { Transaction } from './models/store.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  user: any = null;
  error = '';

  accountBalance: number = 0;
  carbonScore: number = 0;
  sustainabilityLevel: string = '';

  constructor(private authService: AuthService, private router: Router, private transactionService: TransactionService) {}

  ngOnInit() {
    const userStr = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (userStr && token) {
      const userObj = JSON.parse(userStr);
      this.authService.getUserById(userObj.id, token).subscribe({
        next: (res) => {
          if (res.success && res.data) {
            this.user = res.data;
            this.subscribeToTransactions();
          } else {
            this.error = res.message || 'Failed to load user info';
          }
        },
        error: (err) => {
          this.error = err.error?.message || 'Failed to load user info';
        }
      });
    } else {
      this.router.navigate(['/login']);
    }
  }

  subscribeToTransactions() {
    this.transactionService.transactions$.subscribe(transactions => {
      // Filter transactions for this user (if per-user implemented)
      this.updateStats(transactions);
    });
  }

  updateStats(transactions: Transaction[]) {
    if (!transactions || transactions.length === 0) {
      this.accountBalance = 0;
      this.carbonScore = 0;
      this.sustainabilityLevel = 'N/A';
      return;
    }
    this.accountBalance = transactions.reduce((sum, t) => sum + (t.total || 0), 0);
    this.carbonScore = +(transactions.reduce((sum, t) => sum + (t.environmentalScore || 0), 0) / transactions.length).toFixed(2);
    this.sustainabilityLevel = this.getSustainabilityLevel(this.carbonScore);
  }

  getSustainabilityLevel(score: number): string {
    if (score <= 2) return 'Excellent';
    if (score <= 4) return 'Good';
    if (score <= 6) return 'Fair';
    if (score <= 8) return 'Poor';
    return 'Very Poor';
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}

