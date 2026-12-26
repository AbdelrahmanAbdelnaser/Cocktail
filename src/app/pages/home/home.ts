import { Component, computed, effect, inject, OnInit, signal } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowTrendUp } from '@fortawesome/free-solid-svg-icons';
import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { IProduct } from '../../../../product.interface';
@Component({
  selector: 'app-home',
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  route = ROUTE_TOKENS;
  trendArrow = faArrowTrendUp;
  private readonly productService = inject(ProductService);
  private readonly products = this.productService.getProduct();

  hightStarsPrducts = computed(() => {
    let filteredProducts: IProduct[] = this.products().filter(
      (product) => (product.rating ?? 0) > 4,
    );
    return this.randomProducts(filteredProducts, 4);
  });

  newProducts = computed(() => {
    let filteredProducts: IProduct[] = this.products().filter((p) => p.isFeatured === true);
    return this.randomProducts(filteredProducts, 5);
  });

  randomProducts(product: IProduct[], times: number): IProduct[] {
    return [...product].sort(() => Math.random() - 0.5).slice(0, times);
  }
}
