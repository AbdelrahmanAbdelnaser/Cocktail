import { Component, signal } from '@angular/core';
import { Header } from './pages/header/header';
import { Footer } from './pages/footer/footer';
import { Home } from './pages/home/home';
import { Product } from './pages/product/product';
import { ContactUs } from './pages/contact-us/contact-us';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, Home, Product, ContactUs],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('Coctail');
}
