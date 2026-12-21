import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBagShopping } from '@fortawesome/free-solid-svg-icons';
import { faTruck } from '@fortawesome/free-regular-svg-icons';

@Component({
  selector: 'app-product-details',
  imports: [FontAwesomeModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.scss',
})
export class ProductDetails {
  shopIcon = faBagShopping;
  truckIcon = faTruck;
}
