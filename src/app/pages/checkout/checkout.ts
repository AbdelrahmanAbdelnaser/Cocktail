import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faMoneyBill1, faCreditCard } from '@fortawesome/free-regular-svg-icons';
import { faArrowRight, faLock } from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';
import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { CartService } from '../../core/services/cart.service';
import { UserOrder } from '../../../../userOrder.interface';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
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

  private readonly cartService = inject(CartService);
  products = this.cartService.cartProducts;
  subTotal = this.cartService.subTotal;

  private fb = inject(FormBuilder);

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

    console.log('Form is valid');
    // this.saveUserOrder();
  }

  // saveUserOrder() {
  //   const userOrder: UserOrder = {
  //     userId: 1,
  //     products: [...this.products()],
  //     total: this.subTotal(),
  //     status: '',
  //   };

  //   this.cartService.saveOrders(userOrder);
  // }
}
