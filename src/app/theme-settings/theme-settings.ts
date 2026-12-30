import { Component, inject } from '@angular/core';
import { ThemeService } from '../core/services/themes.service';

@Component({
  selector: 'app-theme-settings',
  standalone: true,
  templateUrl: './theme-settings.html',
})
export class ThemeSettings {
  themeService = inject(ThemeService);

  colors = [
    { name: 'Primary Color', variable: '--primary-color', value: '#49382f' },
    { name: 'Secondary Color', variable: '--secondary-color', value: '#6b5548' },
    { name: 'Accent Color', variable: '--accent-color', value: '#914d38' },
    { name: 'Background', variable: '--bg-primary', value: '#f8f5f0' },
    { name: 'Card Background', variable: '--bg-card', value: '#fffcf8' },
    { name: 'Text Primary', variable: '--text-primary', value: '#49382f' },
    { name: 'Text Secondary', variable: '--text-secondary', value: '#6b5548' },
    { name: 'Border Color', variable: '--border-color', value: '#eee2d6' },
  ];

  updateColor(color: any, event: Event): void {
    const value = (event.target as HTMLInputElement).value;

    color.value = value;

    this.themeService.changeColor(color.variable, value);

    localStorage.setItem(
      'site-theme',
      JSON.stringify(
        Object.fromEntries(
          this.colors.map((item) => [
            item.variable
              .replace('--', '')
              .replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()),
            item.value,
          ]),
        ),
      ),
    );
  }

  reset(): void {
    this.themeService.resetTheme();
  }
}
