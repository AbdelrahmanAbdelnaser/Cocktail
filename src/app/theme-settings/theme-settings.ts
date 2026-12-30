import { Component, inject, signal } from '@angular/core';
import { ThemeColors, ThemeService } from '../core/services/themes.service';

@Component({
  selector: 'app-theme-settings',
  standalone: true,
  templateUrl: './theme-settings.html',
  styleUrl: './theme-settings.scss',
})
export class ThemeSettings {
  themeService = inject(ThemeService);
  activePreview = signal(0);

  previewPages = [
    {
      label: 'Home page',
      kicker: 'MADE WITH CARE',
      title: 'Thoughtful little details.',
      description:
        "A preview of your store's colors, from the page background to the call to action.",
      action: 'Explore the collection',
      footer: 'Handmade for you',
    },
    {
      label: 'Collections page',
      kicker: 'THE COLLECTIONS',
      title: 'Find your next favorite.',
      description:
        'Browse the collections with your selected colors across cards and page sections.',
      action: 'Browse collections',
      footer: 'Made in small batches',
    },
    {
      label: 'Product page',
      kicker: 'A CLOSER LOOK',
      title: 'Made for everyday moments.',
      description: 'See how your palette looks on product details, supporting text, and buttons.',
      action: 'View the details',
      footer: 'Thoughtfully crafted',
    },
  ];

  colors: { name: string; key: keyof ThemeColors; description: string }[] = [
    {
      name: 'Primary',
      key: 'primary',
      description: 'Main buttons, headings, and prominent interface elements.',
    },
    {
      name: 'Secondary',
      key: 'secondary',
      description: 'Supporting text, links, and secondary actions.',
    },
    {
      name: 'Accent',
      key: 'accent',
      description: 'Highlights and important interface details.',
    },
    { name: 'Page background', key: 'bgPrimary', description: 'The main canvas behind each page.' },
    {
      name: 'Soft background',
      key: 'bgSecondary',
      description: 'Subtle areas such as banners and page sections.',
    },
    {
      name: 'Card background',
      key: 'bgCard',
      description: 'Product cards, panels, and navigation surfaces.',
    },
    {
      name: 'Section background',
      key: 'bgSection',
      description: 'Grouped content areas and featured sections.',
    },
    {
      name: 'Detail text',
      key: 'textThird',
      description: 'Small labels and decorative text details.',
    },
    {
      name: 'Borders',
      key: 'border',
      description: 'Card outlines, dividers, and form field edges.',
    },
    {
      name: 'Dark surfaces',
      key: 'bgDark',
      description: 'The announcement bar and footer background.',
    },
    {
      name: 'Footer text',
      key: 'textFooter',
      description: 'The softer text color used inside the footer.',
    },
    {
      name: 'Footer divider',
      key: 'borderFooter',
      description: 'The divider line inside the footer.',
    },
    {
      name: 'Button hover',
      key: 'accentHover',
      description: 'The original hover color for buttons and highlighted actions.',
    },
    {
      name: 'Warm section',
      key: 'bgWarmSection',
      description: 'Warm panels on the About and Contact pages.',
    },
    {
      name: 'Contact surface',
      key: 'bgContactSurface',
      description: 'The soft background behind contact information.',
    },
    {
      name: 'Home highlight',
      key: 'bgHomeHighlight',
      description: 'The highlighted subscribe area on the home page.',
    },
  ];

  updateColor(key: keyof ThemeColors, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.themeService.updateTheme({ ...this.themeService.colors, [key]: value });
  }

  reset(): void {
    this.themeService.resetTheme();
  }
}
