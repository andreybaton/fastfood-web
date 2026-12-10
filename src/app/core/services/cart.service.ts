// core/services/cart.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { Dish } from '../models/dish.model';
import { CartItem } from '../models/cart-item.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartItems = signal<CartItem[]>([]);

  // Публичные вычисляемые сигналы
  items = this.cartItems.asReadonly();
  totalItems = computed(() => this.cartItems().reduce((sum, item) => sum + item.quantity, 0));
  totalPrice = computed(() => this.cartItems().reduce((sum, item) => sum + item.dish.price * item.quantity, 0));

  addToCart(dish: Dish): void {
    this.cartItems.update(items => {
      const existingItem = items.find(item => item.dish.id === dish.id);
      if (existingItem) {
        return items.map(item =>
          item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...items, { dish, quantity: 1 }];
    });
  }

  removeFromCart(dishId: number): void {
    this.cartItems.update(items => items.filter(item => item.dish.id !== dishId));
  }

  clearCart(): void {
    this.cartItems.set([]);
  }
}