import { Component, computed, inject, signal } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowTrendUp } from '@fortawesome/free-solid-svg-icons';
import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { Route, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { IProduct } from '../../../../product.interface';
@Component({
  selector: 'app-home',
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  routePath = ROUTE_TOKENS;
  trendArrow = faArrowTrendUp;
  private readonly route = inject(Router);
  private readonly productService = inject(ProductService);
  private readonly products = this.productService.getProduct();
  screenWidth = signal(window.innerWidth);

  constructor() {
    window.addEventListener('resize', () => {
      this.screenWidth.set(window.innerWidth);
    });
  }

  hightStarsPrducts = computed(() => {
    let filteredProducts: IProduct[] = this.products().filter(
      (product) => (product.rating ?? 0) > 4,
    );
    return this.randomProducts(filteredProducts, 4);
  });

  featuredProducts = computed(() => {
    const filteredProducts = this.products().filter((p) => p.isFeatured === true);

    return this.randomProducts(filteredProducts, 5);
  });

  newProducts = computed(() => {
    let count = this.screenWidth() <= 1024 ? 4 : 5;
    return this.featuredProducts().slice(0, count);
  });

  randomProducts(product: IProduct[], times: number): IProduct[] {
    return [...product].sort(() => Math.random() - 0.5).slice(0, times);
  }

  getProductDetails(id: number) {
    this.route.navigate([this.routePath.PRODUCTS, id]);
  }
}
