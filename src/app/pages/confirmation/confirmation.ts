import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-confirmation',
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './confirmation.html',
  styleUrl: './confirmation.scss',
})
export class Confirmation {
  arrowIcon = faArrowRight;
  routePath = ROUTE_TOKENS;
  private readonly orderService = inject(OrderService);

  readonly order = this.orderService.order;
}
