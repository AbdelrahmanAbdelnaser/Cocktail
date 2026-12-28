// import { computed, effect, inject, Injectable, signal } from '@angular/core';
// import { OrderProduct } from '../../../../orderProduct.interface';
// import { HttpClient } from '@angular/common/http';
// import { UserOrder } from '../../../../userOrder.interface';

// @Injectable({
//   providedIn: 'root',
// })
// export class CartService {
//   cartProducts = signal<OrderProduct[]>([]);
//   private readonly apiUrl: string = '/api/orders';
//   private readonly http = inject(HttpClient);
//   constructor() {
//     const savedProducts: OrderProduct[] = JSON.parse(localStorage.getItem('order') ?? '[]');
//     this.cartProducts.set(savedProducts);
//     effect(() => {
//       localStorage.setItem('order', JSON.stringify(this.cartProducts()));
//     });
//   }
//   addToCart(product: OrderProduct) {
//     this.cartProducts.update((current) => {
//       const index = current.findIndex(
//         (p) =>
//           p.id === product.id &&
//           p.orderColor === product.orderColor &&
//           p.orderSize === product.orderSize,
//       );
//       if (index === -1) {
//         return [...current, product];
//       }
//       return current.map((p, i) =>
//         i === index ? { ...p, orderQuantity: p.orderQuantity + product.orderQuantity } : p,
//       );
//     });
//   }
//   deleteItem(product: OrderProduct) {
//     this.cartProducts.update((current) =>
//       current.filter(
//         (p) =>
//           !(
//             p.id === product.id &&
//             p.orderColor === product.orderColor &&
//             p.orderSize === product.orderSize
//           ),
//       ),
//     );
//   }
//   increase(product: OrderProduct) {
//     this.cartProducts.update((current) => {
//       const index = current.findIndex(
//         (p) =>
//           p.id === product.id &&
//           p.orderColor === product.orderColor &&
//           p.orderSize === product.orderSize,
//       );
//       return current.map((p, i) =>
//         i === index ? { ...p, orderQuantity: p.orderQuantity + 1 } : p,
//       );
//     });
//   }
//   decrease(product: OrderProduct) {
//     this.cartProducts.update((current) => {
//       const index = current.findIndex(
//         (p) =>
//           p.id === product.id &&
//           p.orderColor === product.orderColor &&
//           p.orderSize === product.orderSize,
//       );
//       return current.map((p, i) =>
//         i === index ? { ...p, orderQuantity: p.orderQuantity - 1 } : p,
//       );
//     });
//   }
//   subTotal = computed(() => {
//     const total = this.cartProducts().reduce((total: number, current: OrderProduct) => {
//       return total + current.price * current.orderQuantity;
//     }, 0);
//     return total;
//   });
//   saveOrders(order: UserOrder) {
//     this.http.post(this.apiUrl, order).subscribe();
//   }
// }

// local for menna

import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { OrderProduct } from '../../../../orderProduct.interface';
import { HttpClient } from '@angular/common/http';
import { UserOrder } from '../../../../userOrder.interface';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cartProducts = signal<OrderProduct[]>([]);
  constructor() {
    const savedProducts: OrderProduct[] = JSON.parse(localStorage.getItem('order') ?? '[]');
    this.cartProducts.set(savedProducts);
    effect(() => {
      localStorage.setItem('order', JSON.stringify(this.cartProducts()));
    });
  }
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
  deleteItem(product: OrderProduct) {
    this.cartProducts.update((current) =>
      current.filter(
        (p) =>
          !(
            p.id === product.id &&
            p.orderColor === product.orderColor &&
            p.orderSize === product.orderSize
          ),
      ),
    );
  }
  increase(product: OrderProduct) {
    this.cartProducts.update((current) => {
      const index = current.findIndex(
        (p) =>
          p.id === product.id &&
          p.orderColor === product.orderColor &&
          p.orderSize === product.orderSize,
      );
      return current.map((p, i) =>
        i === index ? { ...p, orderQuantity: p.orderQuantity + 1 } : p,
      );
    });
  }
  decrease(product: OrderProduct) {
    this.cartProducts.update((current) => {
      const index = current.findIndex(
        (p) =>
          p.id === product.id &&
          p.orderColor === product.orderColor &&
          p.orderSize === product.orderSize,
      );
      return current.map((p, i) =>
        i === index ? { ...p, orderQuantity: p.orderQuantity - 1 } : p,
      );
    });
  }
  subTotal = computed(() => {
    const total = this.cartProducts().reduce((total: number, current: OrderProduct) => {
      return total + current.price * current.orderQuantity;
    }, 0);
    return total;
  });
}
