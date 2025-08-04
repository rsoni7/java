import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { Transaction, Store } from '../../models/store.model';
import { TransactionService } from '../../services/transaction.service';
import { StoreDataService } from '../../services/store-data.service';
import { ChartOptions, ChartType, ChartData } from 'chart.js';

@Component({
  selector: 'app-transaction-detail',
  templateUrl: './transaction-detail.component.html',
  styleUrls: ['./transaction-detail.component.scss']
})
export class TransactionDetailComponent implements OnInit, OnDestroy {
  transaction: Transaction | null = null;
  alternativeStores: Store[] = [];
  private destroy$ = new Subject<void>();

  public pieChartType: ChartType = 'doughnut';
  public pieChartData: ChartData<'doughnut'> = { labels: ['Eco-Friendly (0%)', 'Non Eco-Friendly (0%)'], datasets: [{ data: [0, 0], backgroundColor: ['#4caf50', '#e53935'] }] };
  public pieChartOptions: ChartOptions = {
    responsive: true,
    plugins: {
      legend: { display: true, position: 'bottom' },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const value = context.parsed;
            const dataArr = context.chart.data.datasets[context.datasetIndex].data as number[];
            const total = dataArr.reduce((sum, v) => sum + v, 0);
            const percent = total ? ((value / total) * 100).toFixed(0) : '0';
            return `${percent}%`;
          }
        }
      }
    },
    elements: {
      arc: {
        borderWidth: 4,
        borderColor: '#fff'
      }
    }
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private transactionService: TransactionService,
    private storeDataService: StoreDataService
  ) { }

  ngOnInit(): void {
    const transactionId = this.route.snapshot.paramMap.get('id');
    if (transactionId) {
      this.loadTransaction(transactionId);
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadTransaction(transactionId: string): void {
    this.transactionService.transactions$
      .pipe(takeUntil(this.destroy$))
      .subscribe(transactions => {
        this.transaction = transactions.find(t => t.id === transactionId) || null;
        if (this.transaction) {
          this.loadAlternativeStores();
          // Set pie chart data for environmental impact
          const eco = (10 - this.transaction.environmentalScore) * 10;
          const notEco = this.transaction.environmentalScore * 10;
          const total = eco + notEco;
          const ecoPercent = total > 0 ? Math.round((eco / total) * 100) : 0;
          const notEcoPercent = total > 0 ? Math.round((notEco / total) * 100) : 0;
          
          this.pieChartData = {
            labels: [`Eco-Friendly (${ecoPercent}%)`, `Non Eco-Friendly (${notEcoPercent}%)`],
            datasets: [{
              data: [eco, notEco],
              backgroundColor: [
                '#4caf50', // solid green
                '#e53935' // solid red
              ],
              hoverOffset: 12,
              borderWidth: 4,
              borderColor: '#fff'
            }]
          };
        }
      });
  }

  private loadAlternativeStores(): void {
    if (!this.transaction) return;

    const stores = this.storeDataService.getAllStores();
    
    // If the store has a poor environmental score (> 6), suggest better alternatives
    if (this.transaction.environmentalScore > 6) {
      // Get stores with better environmental scores
      this.alternativeStores = stores
        .filter((store: Store) => store.id !== this.transaction!.storeId)
        .filter((store: Store) => this.getStoreEnvironmentalScore(store.name) <= 4)
        .sort((a: Store, b: Store) => this.getStoreEnvironmentalScore(a.name) - this.getStoreEnvironmentalScore(b.name))
        .slice(0, 3); // Show top 3 alternatives
    }
  }

  getStoreEnvironmentalScore(storeName: string): number {
    // Environmental scores by store type (1 = best, 10 = worst)
    const storeScores: { [key: string]: number } = {
      'Green Valley Farmers Market': 1.5,
      'Goodwill Thrift Store': 2.0,
      'CVS Pharmacy': 4.0,
      'Shell Gas Station': 8.5,
      'McDonald\'s': 8.0,
      'Home Depot': 6.5,
      'Target': 6.0,
      'Walmart': 7.0,
      'eBay': 3.0,
      'Amazon': 7.5
    };
    return storeScores[storeName] || 5.0;
  }

  getEnvironmentalScoreClass(score: number): string {
    if (score <= 4) return 'score-excellent';
    else return 'score-very-poor';
  }

  getEnvironmentalDescription(score: number): string {
    if (score <= 2) return 'Excellent eco choice!';
    if (score <= 4) return 'Good for the environment';
    if (score <= 6) return 'Moderate impact';
    if (score <= 8) return 'Consider eco alternatives';
    return 'High environmental impact';
  }

  getEcoPercentage(): number {
    if (!this.transaction) return 0;
    // Calculate non-eco-friendly percentage (higher score = more non-eco-friendly)
    return this.transaction.environmentalScore * 10;
  }

  getCelebrationClass(): string {
    const percentage = this.getEcoPercentage();
    if (percentage <= 20) return 'celebration-great'; // 0-20% non-eco-friendly = Great Choice!
    if (percentage > 20 && percentage <= 40) return 'celebration-good'; // 21-40% non-eco-friendly = Good Choice!
    return 'celebration-could-better'; // 41-100% non-eco-friendly = Could be Better
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString() + ' ' + new Date(date).toLocaleTimeString();
  }

  goToStore(storeId: number): void {
    this.router.navigate(['/store', storeId]);
  }

  goToTransactions(): void {
    this.router.navigate(['/transactions']);
  }

  goToStores(): void {
    this.router.navigate(['/stores']);
  }
} 