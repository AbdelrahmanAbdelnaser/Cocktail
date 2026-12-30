import { Component, HostListener, inject, signal } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { faBagShopping, faBars } from '@fortawesome/free-solid-svg-icons';
import { faSistrix } from '@fortawesome/free-brands-svg-icons';
import { faUser } from '@fortawesome/free-regular-svg-icons';
import { RouterLink } from '@angular/router';
import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-header',
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  i18n = inject(I18nService);
  searchIcon = faSistrix;
  userIcon = faUser;
  bagIcon = faBagShopping;
  barIcon = faBars;
  routes = ROUTE_TOKENS;

  isListOpen = signal(false);

  showList() {
    this.isListOpen.update((value) => !value);
  }

  closeMenu() {
    this.isListOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  closeList(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.nav-list') && !target.closest('.menu-toggle')) {
      this.isListOpen.set(false);
    }
  }
}
