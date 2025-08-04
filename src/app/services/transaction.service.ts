import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Transaction, CartItem } from '../models/store.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private transactions = new BehaviorSubject<Transaction[]>([]);
  
  transactions$ = this.transactions.asObservable();

  constructor() {
    // Load transactions from localStorage on service init
    this.loadTransactions();
  }

  saveTransaction(storeId: number, storeName: string, items: CartItem[], total: number): void {
    const environmentalScore = this.calculateEnvironmentalScore(storeName, items, total);
    
    const newTransaction: Transaction = {
      id: this.generateTransactionId(),
      storeId,
      storeName,
      items: [...items],
      total,
      date: new Date(),
      environmentalScore
    };

    const currentTransactions = this.transactions.value;
    const updatedTransactions = [newTransaction, ...currentTransactions];
    
    this.transactions.next(updatedTransactions);
    this.saveToLocalStorage(updatedTransactions);
  }

  private calculateEnvironmentalScore(storeName: string, items: CartItem[], total: number): number {
    let baseScore = this.getStoreEnvironmentalScore(storeName);
    
    // Adjust score based on total purchase amount (higher spending = slightly worse impact)
    const purchaseMultiplier = Math.min(total / 100, 2); // Cap at 2x multiplier
    
    // Adjust score based on number of items (more items = slightly worse impact)
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const itemMultiplier = Math.min(itemCount / 10, 1.5); // Cap at 1.5x multiplier
    
    let finalScore = baseScore + (purchaseMultiplier * 0.5) + (itemMultiplier * 0.3);
    
    // Ensure score stays within 1-10 range
    return Math.max(1, Math.min(10, Math.round(finalScore * 10) / 10));
  }

  private getStoreEnvironmentalScore(storeName: string): number {
    // Environmental scores by store type (1 = best, 10 = worst)
    const storeScores: { [key: string]: number } = {
      'Green Valley Farmers Market': 1.5, // Most eco-friendly - local, organic
      'Goodwill Thrift Store': 2.0, // Very good - reuse/recycle
      'CVS Pharmacy': 4.0, // Mixed - healthcare needed but packaging
      'Shell Gas Station': 8.5, // Poor - fossil fuels and processed foods
      'McDonald\'s': 8.0, // Poor - fast food, packaging, industrial agriculture
      'Home Depot': 6.5, // Moderate-poor - construction/hardware
      'Target': 6.0, // Moderate - retail, some sustainable options
      'Walmart': 7.0, // Poor - large retail, supply chain impact
      'eBay': 3.0, // Good - reuse/secondhand market
      'Amazon': 7.5 // Poor - packaging, shipping, consumption
    };

    return storeScores[storeName] || 5.0; // Default to middle score if store not found
  }

  private generateTransactionId(): string {
    return 'txn_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  private saveToLocalStorage(transactions: Transaction[]): void {
    localStorage.setItem('greenbank_transactions', JSON.stringify(transactions));
  }

  private loadTransactions(): void {
    const stored = localStorage.getItem('greenbank_transactions');
    if (stored) {
      try {
        const transactions = JSON.parse(stored);
        // Convert date strings back to Date objects and add environmental score if missing
        transactions.forEach((t: any) => {
          t.date = new Date(t.date);
          // Add environmental score to old transactions that don't have it
          if (!t.environmentalScore) {
            t.environmentalScore = this.calculateEnvironmentalScore(t.storeName, t.items, t.total);
          }
        });
        this.transactions.next(transactions);
      } catch (error) {
        console.error('Error loading transactions:', error);
      }
    }
  }

  clearAllTransactions(): void {
    this.transactions.next([]);
    localStorage.removeItem('greenbank_transactions');
  }
} 