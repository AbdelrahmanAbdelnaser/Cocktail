import { Component, signal } from '@angular/core';
import { Header } from './pages/header/header';
import { Footer } from './pages/footer/footer';
import { Home } from './pages/home/home';
import { Product } from './pages/product/product';
import { ContactUs } from './pages/contact-us/contact-us';
import { AboutUs } from './pages/about-us/about-us';
import { ForgetPassword } from './pages/forget-password/forget-password';
import { Registartion } from './pages/registartion/registartion';
import { Login } from './pages/login/login';
import { Confirmation } from './pages/confirmation/confirmation';
import { Checkout } from './pages/checkout/checkout';
import { ShoppingCart } from './pages/shopping-cart/shopping-cart';
import { Categories } from './pages/categories/categories';
import { ProductDetails } from './pages/product-details/product-details';

@Component({
  selector: 'app-root',
  imports: [
    Header,
    Footer,
    Home,
    Product,
    ContactUs,
    AboutUs,
    ForgetPassword,
    Registartion,
    Login,
    Confirmation,
    Checkout,
    ShoppingCart,
    Categories,
    ProductDetails,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('Cocktail');
}
