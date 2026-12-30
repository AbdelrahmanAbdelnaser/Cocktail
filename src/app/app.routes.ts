import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Product } from './pages/product/product';
import { ProductDetails } from './pages/product-details/product-details';
import { AboutUs } from './pages/about-us/about-us';
import { Categories } from './pages/categories/categories';
import { Checkout } from './pages/checkout/checkout';
import { Confirmation } from './pages/confirmation/confirmation';
import { ContactUs } from './pages/contact-us/contact-us';
import { ForgetPassword } from './pages/forget-password/forget-password';
import { Login } from './pages/login/login';
import { Registartion } from './pages/registartion/registartion';
import { ShoppingCart } from './pages/shopping-cart/shopping-cart';
import { NotFoundComponent } from './pages/not-found/not-found';
import { ROUTE_TOKENS } from './constants/route-tokens';
import { ThemeSettings } from './theme-settings/theme-settings';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    pathMatch: 'full',
  },
  {
    path: ROUTE_TOKENS.HOME,
    component: Home,
    pathMatch: 'full',
  },
  {
    path: ROUTE_TOKENS.PRODUCTS,
    component: Product,
    pathMatch: 'full',
  },
  {
    path: `${ROUTE_TOKENS.PRODUCTS}/:id`,
    component: ProductDetails,
    pathMatch: 'full',
  },
  {
    path: ROUTE_TOKENS.ABOUT,
    component: AboutUs,
    pathMatch: 'full',
  },
  {
    path: ROUTE_TOKENS.CATEGORIES,
    component: Categories,
    pathMatch: 'full',
  },
  {
    path: ROUTE_TOKENS.CHECKOUT,
    component: Checkout,
    pathMatch: 'full',
  },
  {
    path: ROUTE_TOKENS.CONFIRMATION,
    component: Confirmation,
    pathMatch: 'full',
  },
  {
    path: ROUTE_TOKENS.CONTACT,
    component: ContactUs,
    pathMatch: 'full',
  },
  {
    path: ROUTE_TOKENS.FORGOT_PASSWORD,
    component: ForgetPassword,
    pathMatch: 'full',
  },
  {
    path: ROUTE_TOKENS.LOGIN,
    component: Login,
    pathMatch: 'full',
  },
  {
    path: ROUTE_TOKENS.REGISTER,
    component: Registartion,
    pathMatch: 'full',
  },
  {
    path: ROUTE_TOKENS.CART,
    component: ShoppingCart,
    pathMatch: 'full',
  },

  {
    path: 'theme',
    loadComponent: () => import('./theme-settings/theme-settings').then((m) => m.ThemeSettings),
  },
  {
    path: '**',
    component: NotFoundComponent,
  },
];
