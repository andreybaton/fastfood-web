import { Component, input, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Dish } from '../../../core/models/dish.model';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-dish-card',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <div class="dish-card">
      <img [src]="dish().imageUrl" [alt]="dish().name" class="dish-image" />
      <div class="dish-info">
        <h3>{{ dish().name }}</h3>
        <p class="description">{{ dish().description }}</p>
        <div class="dish-footer">
          <span class="price">
            {{ dish().price | currency:'RUB':'symbol-narrow':'1.0-0' }}
          </span>
          <button (click)="cartService.addToCart(dish())" class="add-button">
            В корзину
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dish-card {
      background: #fff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      display: flex;
      flex-direction: column;
      transition: transform .2s, box-shadow .2s;
    }
    .dish-card:hover { transform: translateY(-4px); box-shadow: 0 6px 20px rgba(0,0,0,0.12); }
    .dish-image { width: 100%; height: 180px; object-fit: cover; display: block; }
    .dish-info { padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
    .dish-info h3 { margin: 0; font-size: 17px; color: #222; }
    .description { margin: 0; font-size: 13px; color: #777; flex: 1; min-height: 34px; }
    .dish-footer { display: flex; justify-content: space-between; align-items: center; }
    .price { font-weight: 700; font-size: 18px; color: #d62828; }
    .add-button {
      background: #d62828; color: #fff; border: none; border-radius: 8px;
      padding: 8px 14px; cursor: pointer; font-weight: 600;
    }
    .add-button:hover { background: #b52020; }
  `]
})
export class DishCardComponent {
  dish = input.required<Dish>();
  cartService = inject(CartService);
}