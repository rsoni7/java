import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem, Product } from '../models/store.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = new BehaviorSubject<CartItem[]>([]);
  private currentStoreId = new BehaviorSubject<number | null>(null);

  cartItems$ = this.cartItems.asObservable();
  currentStoreId$ = this.currentStoreId.asObservable();

  constructor() { }

  addToCart(product: Product, storeId: number): void {
    const currentItems = this.cartItems.value;
    const currentStore = this.currentStoreId.value;

    // If switching stores, clear cart
    if (currentStore !== null && currentStore !== storeId) {
      this.clearCart();
    }

    this.currentStoreId.next(storeId);

    const existingItem = currentItems.find(item => item.product.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
      this.cartItems.next([...currentItems]);
    } else {
      const newItem: CartItem = {
        product,
        quantity: 1,
        storeId
      };
      this.cartItems.next([...currentItems, newItem]);
    }
  }

  removeFromCart(productId: number): void {
    const currentItems = this.cartItems.value;
    const updatedItems = currentItems.filter(item => item.product.id !== productId);
    this.cartItems.next(updatedItems);

    if (updatedItems.length === 0) {
      this.currentStoreId.next(null);
    }
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    const currentItems = this.cartItems.value;
    const item = currentItems.find(item => item.product.id === productId);
    
    if (item) {
      item.quantity = quantity;
      this.cartItems.next([...currentItems]);
    }
  }

  clearCart(): void {
    this.cartItems.next([]);
    this.currentStoreId.next(null);
  }

  getCartTotal(): number {
    return this.cartItems.value.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0);
  }
} 