import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faAngleDown } from '@fortawesome/free-solid-svg-icons';
import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class Product {
  searchIcon = faMagnifyingGlass;
  angelDown = faAngleDown;
  routePath = ROUTE_TOKENS;
}
