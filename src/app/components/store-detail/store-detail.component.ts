import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { Store, Product, CartItem } from '../../models/store.model';
import { StoreDataService } from '../../services/store-data.service';
import { CartService } from '../../services/cart.service';
import { TransactionService } from '../../services/transaction.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-store-detail',
  templateUrl: './store-detail.component.html',
  styleUrls: ['./store-detail.component.scss']
})
export class StoreDetailComponent implements OnInit, OnDestroy {
  store?: Store;
  cartItems: CartItem[] = [];
  cartTotal = 0;
  showConfirmationDialog = false;
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private storeDataService: StoreDataService,
    private cartService: CartService,
    private transactionService: TransactionService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    const storeId = Number(this.route.snapshot.paramMap.get('id'));
    this.store = this.storeDataService.getStoreById(storeId);
    
    if (!this.store) {
      this.router.navigate(['/']);
      return;
    }

    this.cartService.cartItems$
      .pipe(takeUntil(this.destroy$))
      .subscribe(items => {
        this.cartItems = items;
        this.cartTotal = this.cartService.getCartTotal();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  addToCart(product: Product): void {
    if (this.store) {
      this.cartService.addToCart(product, this.store.id);
    }
  }

  removeFromCart(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  updateQuantity(productId: number, quantity: number): void {
    this.cartService.updateQuantity(productId, quantity);
  }

  getProductQuantityInCart(productId: number): number {
    const item = this.cartItems.find(item => item.product.id === productId);
    return item ? item.quantity : 0;
  }

  buyItems(): void {
    if (this.cartItems.length > 0 && this.store) {
      this.showConfirmationDialog = true;
    }
  }

  onConfirmPurchase(): void {
    if (this.cartItems.length > 0 && this.store) {
      const totalToShow = this.cartService.getCartTotal();
      console.log('Cart Items:', this.cartItems);
      console.log('Cart Total:', this.cartTotal);
      this.transactionService.saveTransaction(
        this.store.id,
        this.store.name,
        this.cartItems,
        totalToShow
      );
      
      // Use notification service instead of alert to avoid browser security warnings
      this.notificationService.showSuccess(`Purchase successful! Total: $${this.cartTotal.toFixed(2)}`);

      this.cartService.clearCart();
      this.router.navigate(['/transactions']);
      this.showConfirmationDialog = false;
    }
  }

  onCancelPurchase(): void {
    this.showConfirmationDialog = false;
  }
} 