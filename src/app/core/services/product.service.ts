import { computed, Injectable } from '@angular/core';
import { IProduct } from '../../../../product.interface';
import { httpResource } from '@angular/common/http';
import { products as allProducts } from '../../../../allProducts';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  // api mock server

  private readonly apiUrl: string = '/api/products';
  private readonly products = httpResource<{ products: IProduct[] }[]>(() => this.apiUrl);
  getProducts() {
    return computed(() => this.products.value()?.[0]?.products ?? []);
  }

  randomProducts(product: IProduct[], times: number): IProduct[] {
    return [...product].sort(() => Math.random() - 0.5).slice(0, times);
  }
}

// this is for menna

// import { computed, Injectable } from '@angular/core';
// import { IProduct } from '../../../../product.interface';
// import { httpResource, HttpResourceRef } from '@angular/common/http';
// import { products as allProducts } from '../../../../allProducts';

// @Injectable({
//   providedIn: 'root',
// })
// export class ProductService {
// //////////////////////////////////////////////////////////////
// private readonly products = allProducts;
// getProducts() {
//   return computed(() => this.products?.[0]?.products ?? []);
// }
//////////////////////////////////////////////////////////////////
//   randomProducts(product: IProduct[], times: number): IProduct[] {
//     return [...product].sort(() => Math.random() - 0.5).slice(0, times);
//   }
// }
