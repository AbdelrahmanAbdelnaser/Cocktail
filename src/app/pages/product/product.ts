import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faAngleDown } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-product',
  imports: [FontAwesomeModule],
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class Product {
  searchIcon = faMagnifyingGlass;
  angelDown = faAngleDown;
}
