import { Injectable, signal } from '@angular/core';
import { UserOrder } from '../../../../userOrder.interface';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  order = signal<UserOrder | null>(null);

  setOrder(order: UserOrder) {
    return this.order.set(order);
  }
}
