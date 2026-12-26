import { Component, computed, Inject, inject, OnInit, signal } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBagShopping } from '@fortawesome/free-solid-svg-icons';
import { faTruck } from '@fortawesome/free-regular-svg-icons';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-product-details',
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.scss',
})
export class ProductDetails {
  shopIcon = faBagShopping;
  truckIcon = faTruck;
  routePath = ROUTE_TOKENS;
  route = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);
  isVisible = signal(false);

  products = this.productService.getProduct();

  slectedProduct = computed(() => {
    const productId = this.route.snapshot.paramMap.get('id');

    if (productId === null) return [];
    return this.products().filter((p) => p.id === Number(productId));
  });

  showAndHide() {
    this.isVisible.update((value) => !value);
  }
}
