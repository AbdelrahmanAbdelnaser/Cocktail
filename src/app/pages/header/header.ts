import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { faBagShopping, faBars } from '@fortawesome/free-solid-svg-icons';
import { faSistrix } from '@fortawesome/free-brands-svg-icons';
import { faUser } from '@fortawesome/free-regular-svg-icons';

@Component({
  selector: 'app-header',
  imports: [FontAwesomeModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  searchIcon = faSistrix;
  userIcon = faUser;
  bagIcon = faBagShopping;
  barIcon = faBars;
}
