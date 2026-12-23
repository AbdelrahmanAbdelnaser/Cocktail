import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faShieldHalved } from '@fortawesome/free-solid-svg-icons';
@Component({
  selector: 'app-shopping-cart',
  imports: [FontAwesomeModule],
  templateUrl: './shopping-cart.html',
  styleUrl: './shopping-cart.scss',
})
export class ShoppingCart {
  arrowIcon = faArrowLeft;
  shieldIcon = faShieldHalved;
}
