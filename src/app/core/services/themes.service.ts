import { Injectable } from '@angular/core';

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  bgPrimary: string;
  bgSecondary: string;
  bgCard: string;
  bgSection: string;
  textPrimary: string;
  textSecondary: string;
  textThird: string;
  border: string;
}

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  colors: ThemeColors = {
    primary: '#49382f',
    secondary: '#6b5548',
    accent: '#914d38',
    bgPrimary: '#f8f5f0',
    bgSecondary: '#eee2d6',
    bgCard: '#fffcf8',
    bgSection: '#f0e7db',
    textPrimary: '#49382f',
    textSecondary: '#6b5548',
    textThird: '#a15e49',
    border: '#eee2d6',
  };

  constructor() {
    this.loadTheme();
  }

  changeColor(variable: string, value: string): void {
    document.documentElement.style.setProperty(variable, value);
  }

  updateTheme(colors: ThemeColors): void {
    this.colors = { ...colors };

    Object.entries(colors).forEach(([key, value]) => {
      const variable = '--' + key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

      this.changeColor(variable, value);
    });

    localStorage.setItem('site-theme', JSON.stringify(colors));
  }

  loadTheme(): void {
    const saved = localStorage.getItem('site-theme');

    if (saved) {
      this.updateTheme(JSON.parse(saved));
    }
  }

  resetTheme(): void {
    localStorage.removeItem('site-theme');
    location.reload();
  }
}
