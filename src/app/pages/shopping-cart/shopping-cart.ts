import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faShieldHalved } from '@fortawesome/free-solid-svg-icons';
import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-shopping-cart',
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './shopping-cart.html',
  styleUrl: './shopping-cart.scss',
})
export class ShoppingCart {
  arrowIcon = faArrowLeft;
  shieldIcon = faShieldHalved;
  routes = ROUTE_TOKENS;
}
