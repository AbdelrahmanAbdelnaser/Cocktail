import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';
import { ROUTE_TOKENS } from '../../constants/route-tokens';

@Component({
  selector: 'app-registartion',
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './registartion.html',
  styleUrl: './registartion.scss',
})
export class Registartion {
  arrowIcon = faArrowRight;
  routes = ROUTE_TOKENS;
}
