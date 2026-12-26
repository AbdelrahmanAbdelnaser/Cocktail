import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-confirmation',
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './confirmation.html',
  styleUrl: './confirmation.scss',
})
export class Confirmation {
  arrowIcon = faArrowRight;
  routes = ROUTE_TOKENS;
}
