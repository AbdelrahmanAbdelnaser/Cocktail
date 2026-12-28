import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
@Component({
  selector: 'app-categories',
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './categories.html',
  styleUrl: './categories.scss',
})
export class Categories {
  arrowIcon = faArrowRight;
  routePath = ROUTE_TOKENS;
  router = inject(Router);
  private readonly productService = inject(ProductService);

  selectCategory(category: string) {
    this.router.navigate(['/', this.routePath.PRODUCTS]);
    this.productService.getSelectedCategory(category);
  }
}
