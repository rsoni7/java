import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { TransactionService } from '../../services/transaction.service';
import { Router } from '@angular/router';
import { CartItem } from '../../models/store.model';
import { StoreDataService } from '../../services/store-data.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-cart-summary',
  templateUrl: './cart-summary.component.html',
  styleUrls: ['./cart-summary.component.scss']
})
export class CartSummaryComponent implements OnInit {
  cartItems: CartItem[] = [];
  cartTotal = 0;
  showConfirmationDialog = false;

  constructor(
    private cartService: CartService,
    private transactionService: TransactionService,
    private router: Router,
    private storeDataService: StoreDataService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.cartTotal = this.cartService.getCartTotal();
    });
  }

  checkout(): void {
    if (this.cartItems.length === 0) return;
    this.showConfirmationDialog = true;
  }

  onConfirmPurchase(): void {
    if (this.cartItems.length === 0) return;
    const storeId = this.cartItems[0].storeId;
    // Get store name from StoreDataService
    const store = this.storeDataService.getStoreById(storeId);
    const storeName = store ? store.name : '';
    this.transactionService.saveTransaction(storeId, storeName, this.cartItems, this.cartTotal);
    this.cartService.clearCart();
    
    // Use notification service instead of console.log to avoid browser security warnings
    this.notificationService.showSuccess('Transaction completed!');
    
    this.router.navigate(['/transactions']);
    this.showConfirmationDialog = false;
  }

  onCancelPurchase(): void {
    this.showConfirmationDialog = false;
  }

  removeFromCart(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  updateQuantity(productId: number, quantity: number): void {
    this.cartService.updateQuantity(productId, quantity);
  }
}
