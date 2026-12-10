import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero">
      <div class="hero-inner">
        <h1>Шашлык на углях — как летом</h1>
        <p>Готовим из свежего мяса, доставляем горячим за 45 минут.</p>
        <a routerLink="/menu" class="cta">Смотреть меню</a>
      </div>
    </section>

    <section class="features">
      <div class="feature">
        <div class="icon">🔥</div>
        <h3>На углях</h3>
        <p>Настоящий вкус и аромат открытого огня</p>
      </div>
      <div class="feature">
        <div class="icon">⏱️</div>
        <h3>Доставка 45 минут</h3>
        <p>Привезём горячим или вернём деньги</p>
      </div>
      <div class="feature">
        <div class="icon">🥗</div>
        <h3>Свежие продукты</h3>
        <p>Закупаем каждый день у проверенных поставщиков</p>
      </div>
    </section>

    <section class="about">
      <h2>О нас</h2>
      <p>
        Мы — небольшая семейная шашлычная. Готовим так, как готовили бы дома:
        без консервантов, на живом огне, из отборного мяса.
      </p>
    </section>
  `,
  styles: [`
    .hero {
      background: linear-gradient(135deg, #8b1e1e 0%, #d62828 100%);
      color: #fff; padding: 80px 20px; text-align: center;
    }
    .hero-inner { max-width: 700px; margin: 0 auto; }
    .hero h1 { font-size: 40px; margin: 0 0 16px; }
    .hero p  { font-size: 18px; margin: 0 0 28px; opacity: .92; }
    .cta {
      display: inline-block; background: #fff; color: #8b1e1e;
      padding: 14px 32px; border-radius: 10px; font-weight: 700;
      text-decoration: none; transition: transform .2s;
    }
    .cta:hover { transform: scale(1.04); }

    .features {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 24px; max-width: 960px; margin: 60px auto; padding: 0 20px;
    }
    .feature {
      text-align: center; padding: 24px; background: #fff;
      border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    }
    .feature .icon { font-size: 42px; margin-bottom: 12px; }
    .feature h3 { margin: 0 0 8px; }
    .feature p { margin: 0; color: #666; }

    .about { max-width: 800px; margin: 0 auto 80px; padding: 0 20px; text-align: center; }
    .about h2 { font-size: 28px; margin-bottom: 12px; }
    .about p { color: #555; line-height: 1.7; }
  `]
})
export class HomeComponent {}