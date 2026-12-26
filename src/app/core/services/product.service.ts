import { computed, Injectable } from '@angular/core';
import { IProduct } from '../../../../product.interface';
import { httpResource, HttpResourceRef } from '@angular/common/http';
import { products as allProducts } from '../../../../allProducts';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  // api mock server

  // private readonly apiUrl: string = '/api/products';
  // private readonly products = httpResource<{ products: IProduct[] }[]>(() => this.apiUrl);
  // getProduct() {
  //   return computed(() => this.products.value()?.[0]?.products ?? []);
  // }

  // this is for menna

  private readonly products = allProducts;
  getProduct() {
    return computed(() => this.products?.[0]?.products ?? []);
  }
}
