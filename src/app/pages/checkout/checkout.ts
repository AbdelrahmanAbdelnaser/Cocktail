import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faMoneyBill1, faCreditCard } from '@fortawesome/free-regular-svg-icons';
import { faArrowRight, faLock } from '@fortawesome/free-solid-svg-icons';
@Component({
  selector: 'app-checkout',
  imports: [FontAwesomeModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export class Checkout {
  cashIcon = faMoneyBill1;
  creditIcon = faCreditCard;
  arrowIcon = faArrowRight;
  lockIcon = faLock;
}
