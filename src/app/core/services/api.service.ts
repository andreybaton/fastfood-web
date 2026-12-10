import { Injectable, signal } from '@angular/core';
import { Dish } from '../models/dish.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
  dishes = {
    isLoading: () => false,
    error: () => null,
    value: () => [
      { id: 1, name: 'Шашлык из свинины', description: 'Сочный, на углях', price: 350, imageUrl: 'https://picsum.photos/seed/1/300/200', category: 'Шашлык' },
      { id: 2, name: 'Люля-кебаб',        description: 'Из баранины',      price: 320, imageUrl: 'https://picsum.photos/seed/2/300/200', category: 'Шашлык' },
      { id: 3, name: 'Лаваш',              description: 'Свежий',           price: 60,  imageUrl: 'https://picsum.photos/seed/3/300/200', category: 'Хлеб' },
    ] as Dish[],
  };
}