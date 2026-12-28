import { Component, computed, effect, inject, OnDestroy, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faAngleDown, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-product',
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class Product implements OnDestroy {
  // ==================== Constants & Icons ====================

  private readonly MAX_PRICE = 2000;

  readonly searchIcon = faMagnifyingGlass;
  readonly angelDown = faAngleDown;
  readonly routePath = ROUTE_TOKENS;

  // ==================== Services ====================

  private readonly productService = inject(ProductService);

  // ==================== Products & Categories ====================

  products = this.productService.getProducts();

  private readonly allCategories = this.productService.allCategories;

  filteredCategories = signal<Set<string>>(new Set(this.allCategories));

  // ==================== Search Filter ====================

  searchValue = signal<string>('');

  // ==================== Price Filters ====================

  minPrice = signal(0);
  maxPrice = signal(this.MAX_PRICE);

  // ==================== Computed Values ====================

  allChecked = computed(() =>
    [...this.allCategories].every((category) => this.filteredCategories().has(category)),
  );

  minPercent = computed(() => (this.minPrice() / this.MAX_PRICE) * 100);

  maxPercent = computed(() => (this.maxPrice() / this.MAX_PRICE) * 100);

  trackBackground = computed(() => {
    return `linear-gradient(
      to right,
      #ddd ${this.minPercent()}%,
      #49382f ${this.minPercent()}%,
      #49382f ${this.maxPercent()}%,
      #ddd ${this.maxPercent()}%
    )`;
  });

  filteredProducts = computed(() => {
    const search = this.searchValue().toLowerCase().trim();
    const min = this.minPrice();
    const max = this.maxPrice();
    const categories = this.filteredCategories();

    return this.products().filter(
      (product) =>
        product.name.toLowerCase().includes(search) &&
        categories.has(product.category) &&
        product.price >= min &&
        product.price <= max,
    );
  });

  // ==================== Constructor ====================

  constructor() {
    effect(() => {
      const category = this.productService.selectedCategory();

      if (category) {
        this.filteredCategories.set(new Set([category]));
      }
    });
  }

  // ==================== Lifecycle Hooks ====================

  ngOnDestroy() {
    this.productService.clearSelectedCategory();
  }

  // ==================== Search Methods ====================

  searchFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchValue.set(value.toLowerCase());
  }

  // ==================== Category Methods ====================

  onCategoryChange(category: string, event: Event) {
    const isChecked = (event.target as HTMLInputElement).checked;

    if (category === 'All') {
      this.filteredCategories.set(isChecked ? new Set(this.allCategories) : new Set());
      return;
    }

    this.filteredCategories.update((current) => {
      const categories = new Set(current);

      if (isChecked) {
        categories.add(category);
      } else {
        categories.delete(category);
      }

      return categories;
    });
  }

  // ==================== Price Methods ====================

  updateMin(event: Event) {
    const input = event.target as HTMLInputElement;
    const value = Number(input.value);

    if (value <= this.maxPrice()) {
      this.minPrice.set(value);
    } else {
      input.value = this.minPrice().toString();
    }
  }

  updateMax(event: Event) {
    const input = event.target as HTMLInputElement;
    const value = Number(input.value);

    if (value >= this.minPrice()) {
      this.maxPrice.set(value);
    } else {
      input.value = this.maxPrice().toString();
    }
  }

  // ==================== Reset Filters ====================

  resetFilters() {
    this.filteredCategories.set(new Set(this.allCategories));
    this.maxPrice.set(this.MAX_PRICE);
    this.minPrice.set(0);
    this.searchValue.set('');
    this.productService.clearSelectedCategory();
  }
}
