import { Component, computed, inject, signal } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faAngleDown } from '@fortawesome/free-solid-svg-icons';
import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { IProduct } from '../../../../product.interface';

@Component({
  selector: 'app-product',
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class Product {
  searchIcon = faMagnifyingGlass;
  angelDown = faAngleDown;
  routePath = ROUTE_TOKENS;

  private readonly productService = inject(ProductService);

  products = this.productService.getProducts();

  searchValue = signal<string>('');

  searchFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchValue.set(value.toLowerCase());
  }

  filteredProducts = computed(() => {
    return this.products().filter((p) => {
      const search = this.searchValue().toLowerCase().trim();

      return p.name.toLowerCase().includes(search);
    });
  });
}
