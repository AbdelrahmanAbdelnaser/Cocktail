import { AfterViewInit, Component, inject, signal } from '@angular/core';
import { Header } from './pages/header/header';
import { Footer } from './pages/footer/footer';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from './core/services/themes.service';
import { I18nService } from './core/services/i18n.service';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements AfterViewInit {
  private readonly themeService = inject(ThemeService);
  private readonly i18n = inject(I18nService);
  protected readonly title = signal('Cocktail');

  ngAfterViewInit(): void {
    this.i18n.start(document.body);
  }
}
