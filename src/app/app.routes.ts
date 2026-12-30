import { Routes } from '@angular/router';
import { ROUTE_TOKENS } from './constants/route-tokens';

export const routes: Routes = [
  // Home
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
    pathMatch: 'full',
  },
  {
    path: ROUTE_TOKENS.HOME,
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },

  // Products
  {
    path: ROUTE_TOKENS.PRODUCTS,
    loadComponent: () => import('./pages/product/product').then((m) => m.Product),
  },
  {
    path: `${ROUTE_TOKENS.PRODUCTS}/:id`,
    loadComponent: () =>
      import('./pages/product-details/product-details').then((m) => m.ProductDetails),
  },

  // Categories
  {
    path: ROUTE_TOKENS.CATEGORIES,
    loadComponent: () => import('./pages/categories/categories').then((m) => m.Categories),
  },

  // Shopping
  {
    path: ROUTE_TOKENS.CART,
    loadComponent: () => import('./pages/shopping-cart/shopping-cart').then((m) => m.ShoppingCart),
  },
  {
    path: ROUTE_TOKENS.CHECKOUT,
    loadComponent: () => import('./pages/checkout/checkout').then((m) => m.Checkout),
  },
  {
    path: ROUTE_TOKENS.CONFIRMATION,
    loadComponent: () => import('./pages/confirmation/confirmation').then((m) => m.Confirmation),
  },

  // Information
  {
    path: ROUTE_TOKENS.ABOUT,
    loadComponent: () => import('./pages/about-us/about-us').then((m) => m.AboutUs),
  },
  {
    path: ROUTE_TOKENS.CONTACT,
    loadComponent: () => import('./pages/contact-us/contact-us').then((m) => m.ContactUs),
  },

  // Authentication
  {
    path: ROUTE_TOKENS.LOGIN,
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: ROUTE_TOKENS.REGISTER,
    loadComponent: () => import('./pages/registartion/registartion').then((m) => m.Registartion),
  },
  {
    path: ROUTE_TOKENS.FORGOT_PASSWORD,
    loadComponent: () =>
      import('./pages/forget-password/forget-password').then((m) => m.ForgetPassword),
  },

  // Settings
  {
    path: ROUTE_TOKENS.THEMESETTINGS,
    loadComponent: () => import('./theme-settings/theme-settings').then((m) => m.ThemeSettings),
  },

  // Not Found
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFoundComponent),
  },
];
