import { Injectable } from '@angular/core';

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  bgPrimary: string;
  bgSecondary: string;
  bgCard: string;
  bgSection: string;
  textThird: string;
  border: string;
  bgDark: string;
  textFooter: string;
  borderFooter: string;
  accentHover: string;
  bgWarmSection: string;
  bgContactSurface: string;
  bgHomeHighlight: string;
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
    textThird: '#a15e49',
    border: '#eee2d6',
    bgDark: '#36271f',
    textFooter: '#dfccc0',
    borderFooter: '#6d5749',
    accentHover: '#a85e42',
    bgWarmSection: '#f1e8de',
    bgContactSurface: '#e6dcd1',
    bgHomeHighlight: '#ebd7cc',
  };

  constructor() {
    this.loadTheme();
  }

  private readonly variables: Record<keyof ThemeColors, string> = {
    primary: '--primary-color',
    secondary: '--secondary-color',
    accent: '--accent-color',
    bgPrimary: '--bg-primary',
    bgSecondary: '--bg-secondary',
    bgCard: '--bg-card',
    bgSection: '--bg-section',
    textThird: '--text-third',
    border: '--border-color',
    bgDark: '--bg-dark',
    textFooter: '--text-footer',
    borderFooter: '--border-footer',
    accentHover: '--accent-hover',
    bgWarmSection: '--bg-warm-section',
    bgContactSurface: '--bg-contact-surface',
    bgHomeHighlight: '--bg-home-highlight',
  };

  changeColor(variable: string, value: string): void {
    document.documentElement.style.setProperty(variable, value);
  }

  updateTheme(colors: ThemeColors): void {
    this.colors = { ...colors };

    (Object.keys(this.variables) as (keyof ThemeColors)[]).forEach((key) =>
      this.changeColor(this.variables[key], this.colors[key]),
    );

    localStorage.setItem('site-theme', JSON.stringify(colors));
  }

  loadTheme(): void {
    const saved = localStorage.getItem('site-theme');

    if (saved) {
      try {
        this.updateTheme({ ...this.colors, ...JSON.parse(saved) });
      } catch {
        localStorage.removeItem('site-theme');
      }
    }
  }

  resetTheme(): void {
    localStorage.removeItem('site-theme');
    this.updateTheme({
      primary: '#49382f',
      secondary: '#6b5548',
      accent: '#914d38',
      bgPrimary: '#f8f5f0',
      bgSecondary: '#eee2d6',
      bgCard: '#fffcf8',
      bgSection: '#f0e7db',
      textThird: '#a15e49',
      border: '#eee2d6',
      bgDark: '#36271f',
      textFooter: '#dfccc0',
      borderFooter: '#6d5749',
      accentHover: '#a85e42',
      bgWarmSection: '#f1e8de',
      bgContactSurface: '#e6dcd1',
      bgHomeHighlight: '#ebd7cc',
    });
    localStorage.removeItem('site-theme');
  }
}
