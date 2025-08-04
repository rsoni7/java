import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { Transaction } from '../../models/store.model';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-environmental-data',
  templateUrl: './environmental-data.component.html',
  styleUrls: ['./environmental-data.component.scss']
})
export class EnvironmentalDataComponent implements OnInit, OnDestroy {
  transactions: Transaction[] = [];
  private destroy$ = new Subject<void>();

  // Environmental data calculations
  averageScore: number = 0;
  totalTransactions: number = 0;
  ecoFriendlyPercentage: number = 0;
  worstStore: string = '';
  bestStore: string = '';

  constructor(
    private transactionService: TransactionService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.transactionService.transactions$
      .pipe(takeUntil(this.destroy$))
      .subscribe(transactions => {
        this.transactions = transactions;
        this.calculateEnvironmentalData();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private calculateEnvironmentalData(): void {
    if (this.transactions.length === 0) {
      this.resetData();
      return;
    }

    this.totalTransactions = this.transactions.length;
    
    // Calculate average score
    const totalScore = this.transactions.reduce((sum, t) => sum + t.environmentalScore, 0);
    this.averageScore = Number((totalScore / this.totalTransactions).toFixed(1));
    
    // Calculate eco-friendly percentage (scores <= 4)
    const ecoFriendlyCount = this.transactions.filter(t => t.environmentalScore <= 4).length;
    this.ecoFriendlyPercentage = Number(((ecoFriendlyCount / this.totalTransactions) * 100).toFixed(1));
    
    // Find best and worst stores
    this.findBestAndWorstStores();
  }

  private findBestAndWorstStores(): void {
    const storeScores = new Map<string, number[]>();
    
    // Group scores by store
    this.transactions.forEach(t => {
      if (!storeScores.has(t.storeName)) {
        storeScores.set(t.storeName, []);
      }
      storeScores.get(t.storeName)!.push(t.environmentalScore);
    });
    
    // Calculate average scores per store
    const storeAverages = new Map<string, number>();
    storeScores.forEach((scores, storeName) => {
      const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
      storeAverages.set(storeName, average);
    });
    
    // Find best (lowest score) and worst (highest score)
    let bestScore = Infinity;
    let worstScore = -Infinity;
    
    storeAverages.forEach((score, storeName) => {
      if (score < bestScore) {
        bestScore = score;
        this.bestStore = storeName;
      }
      if (score > worstScore) {
        worstScore = score;
        this.worstStore = storeName;
      }
    });
  }

  private resetData(): void {
    this.averageScore = 0;
    this.totalTransactions = 0;
    this.ecoFriendlyPercentage = 0;
    this.bestStore = '';
    this.worstStore = '';
  }

  getScoreClass(score: number): string {
    if (score <= 4) return 'score-excellent';
    else return 'score-very-poor';
  }

  goToStores(): void {
    this.router.navigate(['/']);
  }

  goToTransactions(): void {
    this.router.navigate(['/transactions']);
  }

  goToEnvironmentalFacts(): void {
    this.router.navigate(['/environmental-facts']);
  }
} 