import { Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe],
  template: `
    <div class="checkout">
      <h1>Оформление заказа</h1>

      @if (cart.items().length === 0) {
        <p class="empty">Корзина пуста. Перейдите в <a routerLink="/menu">меню</a>.</p>
      } @else {
        <div class="layout">
          <form class="form" (ngSubmit)="submit()" #f="ngForm">
            <h2>Контактные данные</h2>

            <label>
              Имя
              <input name="name" [(ngModel)]="model.name" required minlength="2" />
            </label>

            <label>
              Телефон
              <input name="phone" [(ngModel)]="model.phone"
                     required pattern="^\\+?[0-9 ()-]{10,}$" />
            </label>

            <label>
              Адрес доставки
              <input name="address" [(ngModel)]="model.address" required />
            </label>

            <label>
              Комментарий
              <textarea name="comment" [(ngModel)]="model.comment" rows="3"></textarea>
            </label>

            <button type="submit" [disabled]="f.invalid || submitting">
              {{ submitting ? 'Отправка...' : 'Оформить заказ' }}
            </button>

            @if (message) {
              <p class="message">{{ message }}</p>
            }
          </form>

          <aside class="summary">
            <h2>Ваш заказ</h2>
            <ul>
              @for (item of cart.items(); track item.dish.id) {
                <li>
                  <span>{{ item.dish.name }} × {{ item.quantity }}</span>
                  <span>{{ item.dish.price * item.quantity | currency:'RUB':'symbol-narrow':'1.0-0' }}</span>
                </li>
              }
            </ul>
            <div class="total">
              <span>Итого:</span>
              <span>{{ cart.totalPrice() | currency:'RUB':'symbol-narrow':'1.0-0' }}</span>
            </div>
          </aside>
        </div>
      }
    </div>
  `,
  styles: [`
    .checkout { max-width: 1000px; margin: 40px auto; padding: 0 20px; }
    .checkout h1 { margin: 0 0 24px; }
    .layout { display: grid; grid-template-columns: 1.4fr 1fr; gap: 32px; }
    @media (max-width: 720px) { .layout { grid-template-columns: 1fr; } }
    .form { background: #fff; padding: 24px; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
    .form h2 { margin: 0 0 16px; }
    .form label { display: block; margin-bottom: 14px; font-size: 14px; color: #444; }
    .form input, .form textarea {
      width: 100%; padding: 10px; border: 1px solid #ccc;
      border-radius: 8px; margin-top: 6px; font-size: 15px; box-sizing: border-box;
    }
    .form button {
      background: #d62828; color: #fff; border: none; border-radius: 8px;
      padding: 12px 24px; font-weight: 700; cursor: pointer; margin-top: 8px;
    }
    .form button:disabled { background: #aaa; cursor: not-allowed; }
    .message { margin-top: 12px; color: #2a7a2a; }
    .summary { background: #fff; padding: 24px; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); height: fit-content; }
    .summary ul { list-style: none; padding: 0; margin: 0 0 16px; }
    .summary li { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee; }
    .total { display: flex; justify-content: space-between; font-weight: 700; font-size: 18px; }
    .empty { color: #666; }
  `]
})
export class CheckoutComponent {
  cart = inject(CartService);
  private router = inject(Router);

  model = { name: '', phone: '', address: '', comment: '' };
  submitting = false;
  message = '';

  submit(): void {
    if (this.cart.items().length === 0) return;
    this.submitting = true;
    // Здесь должен быть вызов ApiService.createOrder(...)
    // В демо-варианте просто имитируем успех.
    setTimeout(() => {
      this.message = 'Заказ принят! Мы свяжемся с вами для подтверждения.';
      this.cart.clearCart();
      this.submitting = false;
      setTimeout(() => this.router.navigate(['/menu']), 2000);
    }, 800);
  }
}