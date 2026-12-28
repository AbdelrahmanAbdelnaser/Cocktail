import { Component, computed, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faShieldHalved } from '@fortawesome/free-solid-svg-icons';
import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { OrderProduct } from '../../../../orderProduct.interface';
import { products } from '../../../../allProducts';
import { DecimalPipe } from '@angular/common';
@Component({
  selector: 'app-shopping-cart',
  imports: [FontAwesomeModule, RouterLink, DecimalPipe],
  templateUrl: './shopping-cart.html',
  styleUrl: './shopping-cart.scss',
})
export class ShoppingCart {
  arrowIcon = faArrowLeft;
  shieldIcon = faShieldHalved;
  routePath = ROUTE_TOKENS;
  router = inject(Router);
  private readonly cartService = inject(CartService);
  products = this.cartService.cartProducts;
  subTotal = this.cartService.subTotal;

  deleteItem(product: OrderProduct) {
    this.cartService.deleteItem(product);
  }

  increase(product: OrderProduct) {
    this.cartService.increase(product);
  }
  decrease(product: OrderProduct) {
    if (product.orderQuantity <= 1) return;
    this.cartService.decrease(product);
  }

  itsOK() {
    this.products().length > 0 ? this.router.navigate(['/', this.routePath.CHECKOUT]) : false;
  }
}
