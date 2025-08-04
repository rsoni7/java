import { Component, OnInit, ViewChild, OnDestroy } from '@angular/core';
import { Chart, ChartConfiguration, ChartType, registerables } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { TransactionService } from './services/transaction.service';
import { AuthService } from './services/auth.service';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { Transaction } from './models/store.model';

Chart.register(...registerables);

interface CarbonTransaction {
  id: string;
  date: Date;
  merchant: string;
  category: string;
  amount: number;
  carbonEmissions: number; // kg CO2
  ecoFriendly: boolean;
  description: string;
}

interface MonthlyEmissions {
  month: string;
  emissions: number;
  transactions: number;
}

@Component({
  selector: 'app-carbon-dashboard',
  templateUrl: './carbon-dashboard.component.html',
  styleUrls: ['./carbon-dashboard.component.css']
})
export class CarbonDashboardComponent implements OnInit, OnDestroy {
  @ViewChild(BaseChartDirective) chart: BaseChartDirective | undefined;

  private destroy$ = new Subject<void>();
  user: any = null;
  error = '';
  loading = false;
  ecoTipsLoading = false;
  showEcoTipsModal = false;
  ecoTips = '';

  // Dashboard data
  totalCarbonFootprint = 0;
  monthlyAverage = 0;
  ecoFriendlyPercentage = 0;
  totalTransactions = 0;
  currentMonthEmissions = 0;

  // Transaction data - now sourced from TransactionService
  carbonTransactions: CarbonTransaction[] = [];

  recentTransactions: CarbonTransaction[] = [];
  monthlyEmissionsData: MonthlyEmissions[] = [];

  // Chart configuration
  public barChartType: ChartType = 'bar';
  public barChartData: ChartConfiguration['data'] = {
    labels: [],
    datasets: [
      {
        label: 'Carbon Emissions (kg CO2)',
        data: [],
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 205, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)',
          'rgba(255, 159, 64, 0.6)'
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 205, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(255, 159, 64, 1)'
        ],
        borderWidth: 2
      }
    ]
  };

  public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top'
      },
      title: {
        display: true,
        text: 'Monthly Carbon Emissions'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'CO2 Emissions (kg)'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Month'
        }
      }
    }
  };

  constructor(
    private authService: AuthService, 
    private router: Router,
    private transactionService: TransactionService
  ) {}

  ngOnInit() {
    const userStr = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (userStr && token) {
      const userObj = JSON.parse(userStr);
      this.authService.getUserById(userObj.id, token).subscribe({
        next: (res) => {
          if (res.success && res.data) {
            this.user = res.data;
            this.loadTransactionsAndInitialize();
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

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadTransactionsAndInitialize() {
    // Subscribe to transactions from the transaction service
    this.transactionService.transactions$
      .pipe(takeUntil(this.destroy$))
      .subscribe(transactions => {
        this.carbonTransactions = this.convertToCarbonTransactions(transactions);
        this.initializeDashboard();
      });
  }

  convertToCarbonTransactions(transactions: Transaction[]): CarbonTransaction[] {
    return transactions.map(transaction => ({
      id: transaction.id,
      date: transaction.date,
      merchant: transaction.storeName,
      category: this.getCategoryFromStore(transaction.storeName),
      amount: transaction.total,
      carbonEmissions: this.calculateCarbonEmissions(transaction),
      ecoFriendly: transaction.environmentalScore <= 4,
      description: this.generateDescription(transaction)
    }));
  }

  getCategoryFromStore(storeName: string): string {
    const categoryMap: { [key: string]: string } = {
      'Green Valley Farmers Market': 'Groceries',
      'Goodwill Thrift Store': 'Clothing',
      'CVS Pharmacy': 'Healthcare',
      'Shell Gas Station': 'Transportation',
      'McDonald\'s': 'Food & Dining',
      'Home Depot': 'Home Improvement',
      'Target': 'Retail',
      'Walmart': 'Retail',
      'eBay': 'Online Shopping',
      'Amazon': 'Online Shopping'
    };
    return categoryMap[storeName] || 'Miscellaneous';
  }

  calculateCarbonEmissions(transaction: Transaction): number {
    // Calculate carbon emissions based on environmental score and amount
    // Higher environmental score = more carbon emissions
    // Formula: base emissions from score + amount-based multiplier
    const baseEmissions = transaction.environmentalScore * 2; // 2-20 kg base
    const amountMultiplier = transaction.total / 100; // Amount factor
    return Math.round((baseEmissions + amountMultiplier) * 100) / 100;
  }

  generateDescription(transaction: Transaction): string {
    const itemCount = transaction.items.reduce((sum, item) => sum + item.quantity, 0);
    const itemNames = transaction.items.slice(0, 2).map(item => item.product.name).join(', ');
    const moreItems = transaction.items.length > 2 ? ` and ${transaction.items.length - 2} more items` : '';
    return `Purchase of ${itemNames}${moreItems} (${itemCount} items total)`;
  }

  initializeDashboard() {
    this.calculateDashboardStats();
    this.prepareMonthlyEmissionsData();
    this.prepareRecentTransactions();
    this.updateChart();
  }

  calculateDashboardStats() {
    this.totalTransactions = this.carbonTransactions.length;
    this.totalCarbonFootprint = this.carbonTransactions.reduce((sum, t) => sum + t.carbonEmissions, 0);
    
    if (this.totalTransactions > 0) {
      const ecoFriendlyCount = this.carbonTransactions.filter(t => t.ecoFriendly).length;
      this.ecoFriendlyPercentage = Math.round((ecoFriendlyCount / this.totalTransactions) * 100);
      
      // Calculate monthly average based on actual date range of transactions
      const dates = this.carbonTransactions.map(t => t.date);
      const minDate = new Date(Math.min(...dates.map(d => d.getTime())));
      const maxDate = new Date(Math.max(...dates.map(d => d.getTime())));
      const monthsDiff = Math.max(1, (maxDate.getFullYear() - minDate.getFullYear()) * 12 + (maxDate.getMonth() - minDate.getMonth()) + 1);
      this.monthlyAverage = this.totalCarbonFootprint / monthsDiff;
    } else {
      this.ecoFriendlyPercentage = 0;
      this.monthlyAverage = 0;
    }
    
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    this.currentMonthEmissions = this.carbonTransactions
      .filter(t => t.date.getMonth() === currentMonth && t.date.getFullYear() === currentYear)
      .reduce((sum, t) => sum + t.carbonEmissions, 0);
  }

  prepareMonthlyEmissionsData() {
    const monthlyData = new Map<string, { emissions: number, count: number }>();
    
    this.carbonTransactions.forEach(transaction => {
      const monthKey = transaction.date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
      
      if (!monthlyData.has(monthKey)) {
        monthlyData.set(monthKey, { emissions: 0, count: 0 });
      }
      
      const data = monthlyData.get(monthKey)!;
      data.emissions += transaction.carbonEmissions;
      data.count += 1;
    });

    this.monthlyEmissionsData = Array.from(monthlyData.entries()).map(([month, data]) => ({
      month,
      emissions: Math.round(data.emissions * 100) / 100,
      transactions: data.count
    }));
  }

  prepareRecentTransactions() {
    this.recentTransactions = this.carbonTransactions
      .sort((a, b) => b.date.getTime() - a.date.getTime())
      .slice(0, 5);
  }

  updateChart() {
    this.barChartData.labels = this.monthlyEmissionsData.map(data => data.month);
    this.barChartData.datasets[0].data = this.monthlyEmissionsData.map(data => data.emissions);
    
    if (this.chart) {
      this.chart.update();
    }
  }

  getCarbonImpactClass(emissions: number): string {
    if (emissions < 5) return 'low-impact';
    if (emissions < 20) return 'medium-impact';
    return 'high-impact';
  }

  getCarbonImpactText(emissions: number): string {
    if (emissions < 5) return 'Low Impact';
    if (emissions < 20) return 'Medium Impact';
    return 'High Impact';
  }

  async generateEcoTips() {
    this.ecoTipsLoading = true;
    this.showEcoTipsModal = true;
    
    try {
      // Create a prompt based on user's carbon footprint data
      const totalEmissions = this.totalCarbonFootprint;
      const highestEmissionCategory = this.getHighestEmissionCategory();
      const ecoFriendlyRatio = this.ecoFriendlyPercentage;
      
      const prompt = `Based on the following carbon footprint data, provide 3-5 personalized eco-friendly tips:
      - Total monthly carbon emissions: ${totalEmissions.toFixed(1)} kg CO2
      - Highest emission category: ${highestEmissionCategory}
      - Current eco-friendly purchase ratio: ${ecoFriendlyRatio}%
      - Recent high-impact purchases: ${this.getHighImpactCategories().join(', ')}
      
      Please provide specific, actionable tips to reduce carbon footprint while shopping.`;

      // Simulate API call to Gemini (replace with actual API call)
      await this.delay(2000);
      
      this.ecoTips = this.generateMockEcoTips(totalEmissions, highestEmissionCategory, ecoFriendlyRatio);
      
    } catch (error) {
      this.ecoTips = 'Unable to generate personalized tips at this time. Please try again later.';
    } finally {
      this.ecoTipsLoading = false;
    }
  }

  private generateMockEcoTips(totalEmissions: number, highestCategory: string, ecoRatio: number): string {
    const tips = [];
    
    if (totalEmissions > 50) {
      tips.push('🌱 Consider reducing flights and opting for local travel alternatives when possible.');
    }
    
    if (highestCategory === 'Transportation') {
      tips.push('🚗 Try using public transportation, cycling, or electric vehicles for your daily commute.');
    }
    
    if (ecoRatio < 50) {
      tips.push('🛒 Look for eco-certified products and support businesses with strong sustainability practices.');
    }
    
    tips.push('♻️ Choose quality items that last longer rather than frequently replacing cheaper alternatives.');
    tips.push('🌿 Shop locally and seasonally to reduce transportation emissions from your purchases.');
    
    return tips.join('\n\n');
  }

  private getHighestEmissionCategory(): string {
    const categoryEmissions = new Map<string, number>();
    
    this.carbonTransactions.forEach(t => {
      const current = categoryEmissions.get(t.category) || 0;
      categoryEmissions.set(t.category, current + t.carbonEmissions);
    });
    
    let highest = '';
    let maxEmissions = 0;
    
    categoryEmissions.forEach((emissions, category) => {
      if (emissions > maxEmissions) {
        maxEmissions = emissions;
        highest = category;
      }
    });
    
    return highest;
  }

  private getHighImpactCategories(): string[] {
    const highImpactTransactions = this.carbonTransactions
      .filter(t => t.carbonEmissions > 20)
      .map(t => t.category);
    
    return [...new Set(highImpactTransactions)];
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  closeEcoTipsModal() {
    this.showEcoTipsModal = false;
    this.ecoTips = '';
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}