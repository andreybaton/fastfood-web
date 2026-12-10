// app.component.ts
import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CartService } from './core/services/cart.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <header class="app-header">
      <a routerLink="/home" class="logo">ЛЕТО ШАШЛЫК</a>
      <nav>
        <a routerLink="/menu">Меню</a>
        <a routerLink="/checkout" class="cart-link">
          🛒 Корзина ({{ cartService.totalItems() }})
        </a>
      </nav>
    </header>
    <main>
      <router-outlet />
    </main>
  `,
  styles: [/* ... стили ... */]
})
export class AppComponent {
  cartService = inject(CartService);
}