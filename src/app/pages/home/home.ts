import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { fromEvent, map } from 'rxjs';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowTrendUp } from '@fortawesome/free-solid-svg-icons';

import { IProduct } from '../../../../product.interface';
import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-home',
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  // ==================== Icons & Constants ====================

  routePath = ROUTE_TOKENS;
  trendArrow = faArrowTrendUp;
  router = inject(Router);

  // ==================== Dependencies Injection ====================

  private readonly route = inject(Router);
  private readonly productService = inject(ProductService);

  // ==================== Signals ====================

  /** Stores the reactive product list. */
  private readonly products = this.productService.getProducts();

  /** Tracks the current browser window width. */
  screenWidth = toSignal(fromEvent(window, 'resize').pipe(map(() => window.innerWidth)), {
    initialValue: window.innerWidth,
  });

  // ==================== Computed Signals ====================

  /** Returns four randomly selected products with ratings above 4. */
  hightStarsPrducts = computed(() => {
    const filteredProducts: IProduct[] = this.products().filter(
      (product) => (product.rating ?? 0) > 4,
    );

    return this.randomProducts(filteredProducts, 4);
  });

  /** Returns randomly selected products marked as featured. */
  featuredProducts = computed(() => {
    const filteredProducts = this.products().filter((p) => p.isFeatured);

    return this.randomProducts(filteredProducts, 5);
  });

  /** Returns a responsive number of featured products based on screen width. */
  newProducts = computed(() => {
    const count = this.screenWidth() <= 1024 ? 4 : 5;

    return this.featuredProducts().slice(0, count);
  });

  // ==================== Methods ====================

  /**
   * Returns a specified number of randomly selected products.
   * @param product - The array of products to select from.
   * @param times - The number of products to return.
   */
  randomProducts(product: IProduct[], times: number) {
    return this.productService.randomProducts(product, times);
  }

  /**
   * Navigates to the details page of the selected product.
   * @param id - The unique identifier of the product.
   */
  getProductDetails(id: number) {
    this.route.navigate([this.routePath.PRODUCTS, id]);
  }

  selectCategory(category: string) {
    this.router.navigate(['/', this.routePath.PRODUCTS]);
    this.productService.getSelectedCategory(category);
  }
}
