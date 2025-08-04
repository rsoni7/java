import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  @Input() title: string = 'Greenbank Shopping';
  @Input() showBackButton: boolean = true;
  @Input() showTransactionsButton: boolean = true;
  @Input() showClearButton: boolean = false;
  @Output() clearHistory = new EventEmitter<void>();

  constructor(private router: Router) {}

  goToHome() {
    this.router.navigate(['/home']);
  }

  goToDashboard() {
    this.router.navigate(['/carbon-dashboard']);
  }

  goToStores() {
    this.router.navigate(['/stores']);
  }
  goToGiaHelp() {
    this.router.navigate(['/chat']);
  }

  goToTransactions() {
    this.router.navigate(['/transactions']);
  }

  goToEnvironmentalFacts() {
    this.router.navigate(['/environmental-facts']);
  }

  goBack() {
    this.router.navigate(['/']);
  }

  onClearHistory() {
    this.clearHistory.emit();
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}

