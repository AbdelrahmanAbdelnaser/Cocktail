import { Component, inject, OnInit, signal } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { faBagShopping, faBars } from '@fortawesome/free-solid-svg-icons';
import { faSistrix } from '@fortawesome/free-brands-svg-icons';
import { faUser } from '@fortawesome/free-regular-svg-icons';
import { RouterLink } from '@angular/router';
import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-header',
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit {
  searchIcon = faSistrix;
  userIcon = faUser;
  bagIcon = faBagShopping;
  barIcon = faBars;
  routes = ROUTE_TOKENS;
  http = inject(HttpClient);

  isListOpen = signal(false);

  showList(event: MouseEvent) {
    this.isListOpen.update((value) => !value);
  }

  ngOnInit(): void {
    this.http.get('/api/users').subscribe((result) => {
      console.log(result);
    });
  }
}
