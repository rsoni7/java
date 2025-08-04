import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { Transaction } from '../../models/store.model';
import { TransactionService } from '../../services/transaction.service';
import { ChartOptions, ChartType, ChartData } from 'chart.js';


@Component({
  selector: 'app-transaction-history',
  templateUrl: './transaction-history.component.html',
  styleUrls: ['./transaction-history.component.scss']
})
export class TransactionHistoryComponent implements OnInit, OnDestroy {
  transactions: Transaction[] = [];
  private destroy$ = new Subject<void>();


  public barChartOptions: ChartOptions = {
    responsive: true,
    indexAxis: 'y',
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: true,
        callbacks: {
          label: function(context) {
            // Show the dataset label and value with at most 2 decimal digits
            const value = context.parsed.x;
            return `${context.dataset.label || ''}: ${typeof value === 'number' ? value.toFixed(2) : value}`;
          }
        }
      }
    },
    layout: { padding: 0 },
    elements: { bar: { borderWidth: 0, borderSkipped: false } },
    scales: {
      x: {
        min: 0,
        max: 10,
        display: false,
        stacked: true,
        grid: { display: false }
      },
      y: {
        display: false,
        stacked: true,
        grid: { display: false }
      }
    }
  };

  public barChartType: ChartType = 'bar';
  public barChartLegend = false;
  
  
  // Single horizontal stacked bar with two segments
 public barChartData: ChartData<'bar'> = {
  labels: [''],
  datasets: [
    {
      data: [6], // Eco friendly (green)
      backgroundColor: '#4caf50',
      barPercentage: 1.0,
      categoryPercentage: 1.0,
      borderWidth: 0,
      borderSkipped: false
    },
    {
      data: [4], // Not eco friendly (red)
      backgroundColor: '#e53935',
      barPercentage: 1.0,
      categoryPercentage: 1.0,
      borderWidth: 0,
      borderSkipped: false
    }
  ]
};




  constructor(
    private transactionService: TransactionService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.transactionService.transactions$
      .pipe(takeUntil(this.destroy$))
      .subscribe(transactions => {
        this.transactions = transactions;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  goToStores(): void {
    this.router.navigate(['/']);
  }

  goToTransactionDetail(transactionId: string): void {
    this.router.navigate(['/transaction', transactionId]);
  }

  clearHistory(): void {
    if (confirm('Are you sure you want to clear all transaction history?')) {
      this.transactionService.clearAllTransactions();
    }
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString() + ' ' + new Date(date).toLocaleTimeString();
  }



  getTransactionBarChartData(score: number): any {
  return {
    labels: [''],
    datasets: [
      {
        data: [score], // Eco friendly (green)
        backgroundColor: '#e53935',
        barPercentage: 1.0,
        categoryPercentage: 1.0,
        borderWidth: 0,
        borderSkipped: false
      },
      {
        data: [10 - score], // Not eco friendly (red)
        backgroundColor: '#4caf50',
        barPercentage: 1.0,
        categoryPercentage: 1.0,
        borderWidth: 0,
        borderSkipped: false
      }
    ]
  };
}
  
  getEnvironmentalDescription(score: number): string {
    if (score <= 2) {
      return 'Excellent eco choice!';
    } else if (score <= 4) {
      return 'Good for the environment';
    } else if (score <= 6) {
      return 'Moderate impact';
    } else if (score <= 8) {
      return 'Consider eco alternatives';
    } else {
      return 'High environmental impact';
    }
  }
} 