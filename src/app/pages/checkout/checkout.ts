import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faMoneyBill1, faCreditCard } from '@fortawesome/free-regular-svg-icons';
import { faArrowRight, faLock } from '@fortawesome/free-solid-svg-icons';
import { Router, RouterLink } from '@angular/router';
import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { CartService } from '../../core/services/cart.service';
import { UserOrder } from '../../../../userOrder.interface';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { OrderService } from '../../core/services/order.service';
@Component({
  selector: 'app-checkout',
  imports: [FontAwesomeModule, RouterLink, ReactiveFormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export class Checkout {
  cashIcon = faMoneyBill1;
  creditIcon = faCreditCard;
  arrowIcon = faArrowRight;
  lockIcon = faLock;
  routePath = ROUTE_TOKENS;
  router = inject(Router);

  private readonly orderService = inject(OrderService);
  private readonly cartService = inject(CartService);
  products = this.cartService.cartProducts;
  subTotal = this.cartService.subTotal;

  private fb = inject(FormBuilder).nonNullable;

  checkoutForm = this.fb.group({
    fullName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
    governorate: ['', Validators.required],
    city: ['', Validators.required],
    street: ['', Validators.required],
    apartment: [''],
    payment: ['cash', Validators.required],
  });

  placeOrder() {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    const formData = this.checkoutForm.value;

    this.saveUserOrder();

    this.router.navigate(['/', this.routePath.CONFIRMATION]);
    this.products.set([]);
  }

  saveUserOrder() {
    const formData = this.checkoutForm.getRawValue();
    const email = formData.email;
    const userOrder: UserOrder = {
      userId: email,
      products: [...this.products()],
      total: this.subTotal(),
      status: 'Pending',
      customer: formData,
    };
    this.orderService.setOrder(userOrder);
    // this.cartService.saveOrders(userOrder);
  }
}
