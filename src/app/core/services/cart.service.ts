import { Injectable, signal } from '@angular/core';
import { OrderProduct } from '../../../../orderProduct.interface';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cartProducts = signal<OrderProduct[]>([]);

  addToCart(product: OrderProduct) {
    this.cartProducts.update((current) => {
      const index = current.findIndex(
        (p) =>
          p.id === product.id &&
          p.orderColor === product.orderColor &&
          p.orderSize === product.orderSize,
      );

      if (index === -1) {
        return [...current, product];
      }

      return current.map((p, i) =>
        i === index ? { ...p, orderQuantity: p.orderQuantity + product.orderQuantity } : p,
      );
    });
  }
}
