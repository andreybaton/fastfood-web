// features/menu/menu.component.ts
import { Component, inject } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { DishCardComponent } from '../../shared/components/dish-card/dish-card.component';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [DishCardComponent],
  template: `
    <div class="menu-container">
      <h1>Наше меню</h1>
      @if (apiService.dishes.isLoading()) {
        <p>Загрузка меню...</p>
      } @else if (apiService.dishes.error()) {
        <p>Не удалось загрузить меню. Пожалуйста, попробуйте позже.</p>
      } @else {
        <div class="dish-grid">
          @for (dish of apiService.dishes.value(); track dish.id) {
            <app-dish-card [dish]="dish" />
          }
        </div>
      }
    </div>
  `,
  styles: [/* ... стили ... */]
})
export class MenuComponent {
  apiService = inject(ApiService);
}